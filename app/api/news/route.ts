import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { getNews, NewsItem, parseNews, updateNews } from "@/lib/news";

/** The answer for anyone who is not an admin; null lets an admin through. */
async function refuse() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if ((session.user as { role?: string })?.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  return null;
}

const failed = (what: string, error: unknown) => {
  console.error(`Failed to ${what} news:`, error);
  return NextResponse.json({ error: `Failed to ${what} news` }, { status: 500 });
};
const notFound = () => NextResponse.json({ error: "News not found" }, { status: 404 });

export async function GET() {
  try {
    return NextResponse.json(await getNews());
  } catch (error) {
    return failed("load", error);
  }
}

export async function POST(request: Request) {
  try {
    const refused = await refuse();
    if (refused) return refused;
    const parsed = parseNews(await request.json().catch(() => null));
    if ("error" in parsed) return NextResponse.json(parsed, { status: 400 });
    const item: NewsItem = { id: randomUUID(), ...parsed.item };
    await updateNews((news) => ({ news: [...news, item], result: item }));
    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    return failed("add", error);
  }
}

export async function PUT(request: Request) {
  try {
    const refused = await refuse();
    if (refused) return refused;
    const body = await request.json().catch(() => null);
    const parsed = parseNews(body);
    if ("error" in parsed) return NextResponse.json(parsed, { status: 400 });
    const item: NewsItem = { id: String(body.id), ...parsed.item };
    const saved = await updateNews((news) =>
      news.some((n) => n.id === item.id) ? { news: news.map((n) => (n.id === item.id ? item : n)), result: item } : null
    );
    return saved ? NextResponse.json(saved) : notFound();
  } catch (error) {
    return failed("update", error);
  }
}

export async function DELETE(request: Request) {
  try {
    const refused = await refuse();
    if (refused) return refused;
    const id = new URL(request.url).searchParams.get("id");
    const deleted = await updateNews((news) =>
      news.some((n) => n.id === id) ? { news: news.filter((n) => n.id !== id), result: true } : null
    );
    return deleted ? NextResponse.json({ success: true }) : notFound();
  } catch (error) {
    return failed("delete", error);
  }
}
