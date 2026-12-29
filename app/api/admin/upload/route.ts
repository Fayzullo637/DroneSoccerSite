import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import { createWriteStream } from "fs";
import { mkdir, rename, rm } from "fs/promises";
import { Readable, Transform } from "stream";
import { pipeline } from "stream/promises";
import path from "path";
import { VIDEOS_DIR, canStoreVideos } from "@/lib/store";

const ALLOWED_TYPES = ["video/mp4", "video/webm", "video/ogg"];
const MAX_SIZE_BYTES = 2 * 1024 * 1024 * 1024; // 2 GB

class TooLargeError extends Error {}

// POST /api/admin/upload?name=<filename> — raw file as the request body.
// Streamed straight to disk: buffering a large video in memory would kill the server.
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if ((session?.user as any)?.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!canStoreVideos) {
    return NextResponse.json(
      { error: "This server cannot store videos. Upload it to YouTube and paste the link instead." },
      { status: 501 }
    );
  }

  const originalName = new URL(request.url).searchParams.get("name");
  if (!request.body || !originalName) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }
  if (!ALLOWED_TYPES.includes(request.headers.get("content-type") ?? "")) {
    return NextResponse.json({ error: "Only MP4, WebM, OGG videos are allowed" }, { status: 400 });
  }

  const safeName = originalName.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-100);
  const filename = `${Date.now()}_${safeName}`;
  const target = path.join(VIDEOS_DIR, filename);
  const partial = `${target}.part`;

  let size = 0;
  const limit = new Transform({
    transform(chunk, _enc, cb) {
      size += chunk.length;
      cb(size > MAX_SIZE_BYTES ? new TooLargeError() : null, chunk);
    },
  });

  try {
    await mkdir(VIDEOS_DIR, { recursive: true });
    await pipeline(Readable.fromWeb(request.body as any), limit, createWriteStream(partial));
    await rename(partial, target);
    return NextResponse.json({ filename }, { status: 201 });
  } catch (error) {
    await rm(partial, { force: true }).catch(() => {});
    if (error instanceof TooLargeError) {
      return NextResponse.json({ error: "File too large (max 2 GB)" }, { status: 413 });
    }
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
