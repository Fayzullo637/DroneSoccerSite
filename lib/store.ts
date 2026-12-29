import fs from "fs/promises";
import path from "path";

/**
 * Single place that knows where runtime data lives.
 *
 * SEED_DIR  – JSON shipped with the code (courses, lessons, products…), read-only in practice.
 * DATA_DIR  – where the app reads and writes. In production point it at a persistent
 *             disk, otherwise every restart/deploy wipes users, applications and purchases.
 */
const SEED_DIR = path.join(process.cwd(), "data");
export const DATA_DIR = process.env.DATA_DIR || SEED_DIR;
export const VIDEOS_DIR = process.env.DATA_DIR
  ? path.join(process.env.DATA_DIR, "videos")
  : path.join(process.cwd(), "private", "videos");

export function dataPath(...parts: string[]): string {
  return path.join(DATA_DIR, ...parts);
}

/** Read a data file as text, falling back to the seed copy when it was never written. */
export async function readData(file: string): Promise<string> {
  try {
    return await fs.readFile(file, "utf-8");
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== "ENOENT" || DATA_DIR === SEED_DIR) throw err;
    return fs.readFile(path.join(SEED_DIR, path.basename(file)), "utf-8");
  }
}

let counter = 0;

/** Atomic write: a crash mid-write can never leave a half-written (= lost) JSON file. */
export async function writeData(file: string, value: unknown): Promise<void> {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${++counter}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(value, null, 2), "utf-8");
  await fs.rename(tmp, file);
}

// Route handlers are bundled separately, so the lock table must live on globalThis.
const g = globalThis as unknown as { __dataLocks?: Map<string, Promise<unknown>> };
const locks = (g.__dataLocks ??= new Map());

/** Serialise read-modify-write cycles per file so simultaneous requests don't lose data. */
export async function withLock<T>(file: string, fn: () => Promise<T>): Promise<T> {
  const previous = locks.get(file) ?? Promise.resolve();
  const run = previous.catch(() => {}).then(fn);
  locks.set(file, run.catch(() => {}));
  return run;
}
