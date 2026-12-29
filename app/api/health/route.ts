import { NextResponse } from "next/server";
import { checkStorage } from "@/lib/store";

export const dynamic = "force-dynamic";

// Used by the host to decide whether the instance is alive and may receive traffic.
export async function GET() {
  const problems: string[] = [];
  if (!process.env.NEXTAUTH_SECRET) problems.push("NEXTAUTH_SECRET is not set");
  try {
    await checkStorage();
  } catch (error) {
    problems.push(`storage is not usable (${error instanceof Error ? error.message : error})`);
  }
  if (problems.length) {
    console.error("Health check failed:", problems.join("; "));
    return NextResponse.json({ status: "error" }, { status: 503 });
  }
  return NextResponse.json({ status: "ok" });
}
