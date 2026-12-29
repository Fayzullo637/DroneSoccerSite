import { NextResponse } from "next/server";
import { access, constants, mkdir } from "fs/promises";
import { DATA_DIR } from "@/lib/store";

export const dynamic = "force-dynamic";

// Used by the host to decide whether the instance is alive and may receive traffic.
export async function GET() {
  const problems: string[] = [];
  if (!process.env.NEXTAUTH_SECRET) problems.push("NEXTAUTH_SECRET is not set");
  try {
    await mkdir(DATA_DIR, { recursive: true });
    await access(DATA_DIR, constants.R_OK | constants.W_OK);
  } catch {
    problems.push("data directory is not writable");
  }
  if (problems.length) {
    console.error("Health check failed:", problems.join("; "));
    return NextResponse.json({ status: "error" }, { status: 503 });
  }
  return NextResponse.json({ status: "ok" });
}
