import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getServerSession } from "next-auth";
import sharp from "sharp";
import { authOptions } from "../../auth/[...nextauth]/route";
import { dataPath, writeFile } from "@/lib/store";

const MAX_BYTES = 15 * 1024 * 1024;
const FORMATS = ["jpeg", "png", "webp"];

/** Takes a photo from the admin, shrinks it (the free database is small) and returns its address. */
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if ((session.user as { role?: string })?.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const file = (await request.formData().catch(() => null))?.get("image");
  if (!(file instanceof Blob) || file.size === 0) return NextResponse.json({ error: "Choose a picture" }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "The picture is over 15 MB" }, { status: 400 });

  let small: Buffer;
  try {
    const picture = sharp(Buffer.from(await file.arrayBuffer()));
    if (!FORMATS.includes((await picture.metadata()).format ?? "")) throw new Error("wrong format");
    small = await picture.rotate().resize(1200, 1200, { fit: "inside", withoutEnlargement: true }).jpeg({ quality: 80 }).toBuffer();
  } catch {
    return NextResponse.json({ error: "The picture must be JPG, PNG or WebP" }, { status: 400 });
  }

  try {
    const name = `${randomUUID()}.jpg`;
    await writeFile(dataPath("news-images", name), small);
    return NextResponse.json({ image: `/api/news-image/${name}` }, { status: 201 });
  } catch (error) {
    console.error("Failed to save a news picture:", error);
    return NextResponse.json({ error: "Failed to save the picture" }, { status: 500 });
  }
}
