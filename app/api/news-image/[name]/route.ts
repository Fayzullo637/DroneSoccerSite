import { dataPath, readBinary } from "@/lib/store";

/** Pictures uploaded in the admin panel. Names are random and never reused, so browsers may keep them. */
export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const data = /^[0-9a-f-]{36}\.jpg$/.test(name) ? await readBinary(dataPath("news-images", name)) : null;
  if (!data) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(data), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
