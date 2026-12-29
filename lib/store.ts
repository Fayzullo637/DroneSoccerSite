import fs from "fs/promises";
import path from "path";
import { Pool } from "pg";

/**
 * Single place that knows where runtime data lives. Two modes:
 *
 * DATABASE_URL set – Postgres. For hosts without a persistent disk (Render Free).
 * otherwise        – JSON files in DATA_DIR (a persistent disk, or ./data in development).
 *
 * SEED_DIR is the JSON shipped with the code (courses, lessons, products…). It is served
 * until the first change made through the admin panel is saved.
 */
const SEED_DIR = path.join(process.cwd(), "data");
const DATABASE_URL = process.env.DATABASE_URL;
export const DATA_DIR = process.env.DATA_DIR || SEED_DIR;
export const VIDEOS_DIR = process.env.DATA_DIR
  ? path.join(process.env.DATA_DIR, "videos")
  : path.join(process.cwd(), "private", "videos");

/** Videos are too big for the database; without a disk they would vanish on restart. */
export const canStoreVideos = !DATABASE_URL || !!process.env.DATA_DIR;

// Route handlers are bundled separately, so shared state must live on globalThis.
interface State {
  locks: Map<string, Promise<unknown>>;
  cache: Map<string, string>;
  pool?: Pool;
  ready?: Promise<void>;
}
const g = globalThis as unknown as { __store?: State };
const state: State = (g.__store ??= { locks: new Map(), cache: new Map() });

/** Connect and create tables once; a failed attempt is retried on the next call. */
async function database(): Promise<Pool> {
  if (!state.pool) {
    state.pool = new Pool({
      connectionString: DATABASE_URL,
      max: 5,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000,
    });
    // A dropped idle connection (serverless Postgres going to sleep) must not crash the site.
    state.pool.on("error", (err) => console.error("Database connection dropped:", err.message));
  }
  const pool = state.pool;
  state.ready ??= pool
    .query(
      `create table if not exists documents (
         name text primary key, body text not null, updated_at timestamptz not null default now());
       create table if not exists files (
         name text primary key, data bytea not null, created_at timestamptz not null default now());`
    )
    .then(() => undefined);
  try {
    await state.ready;
  } catch (err) {
    state.ready = undefined;
    throw err;
  }
  return pool;
}

/**
 * Throws when storage is unusable. After the first success it no longer touches the database:
 * keep-awake pings would otherwise burn the free database's monthly compute hours.
 */
export async function checkStorage(): Promise<void> {
  if (DATABASE_URL) {
    await database();
  } else {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.access(DATA_DIR, fs.constants.R_OK | fs.constants.W_OK);
  }
}

export function dataPath(...parts: string[]): string {
  return path.join(DATA_DIR, ...parts);
}

/** Name of a data file inside the database, e.g. "users.json" or "passport-photos/1.jpg". */
const nameOf = (file: string) => path.relative(DATA_DIR, file).split(path.sep).join("/");

async function readFile(file: string): Promise<string | null> {
  try {
    return await fs.readFile(file, "utf-8");
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw err;
  }
}

async function readRaw(file: string): Promise<string | null> {
  if (!DATABASE_URL) return readFile(file);
  const name = nameOf(file);
  const cached = state.cache.get(name);
  if (cached !== undefined) return cached;
  const pool = await database();
  const { rows } = await pool.query("select body from documents where name = $1", [name]);
  if (rows.length === 0) return null;
  state.cache.set(name, rows[0].body);
  return rows[0].body;
}

/**
 * Read a JSON data file; `fallback` is returned only when it was never written.
 * Any other failure throws: treating "could not read" as "empty" would make the next
 * save overwrite everything.
 */
export async function readJson<T = any>(file: string, fallback: T): Promise<T> {
  const text = (await readRaw(file)) ?? (await readFile(path.join(SEED_DIR, path.basename(file))));
  return text === null ? fallback : (JSON.parse(text) as T);
}

let counter = 0;

/** Atomic write: a crash mid-write can never leave a half-written (= lost) JSON file. */
export async function writeData(file: string, value: unknown): Promise<void> {
  const text = JSON.stringify(value, null, 2);
  if (DATABASE_URL) {
    const name = nameOf(file);
    const pool = await database();
    await pool.query(
      `insert into documents (name, body) values ($1, $2)
       on conflict (name) do update set body = excluded.body, updated_at = now()`,
      [name, text]
    );
    state.cache.set(name, text);
    return;
  }
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${++counter}.tmp`;
  await fs.writeFile(tmp, text, "utf-8");
  await fs.rename(tmp, file);
}

/** Save a binary file (a picture). */
export async function writeFile(file: string, data: Buffer): Promise<void> {
  if (DATABASE_URL) {
    const pool = await database();
    await pool.query("insert into files (name, data) values ($1, $2)", [nameOf(file), data]);
    return;
  }
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, data);
}

/** A file saved with writeFile, or null when there is none. */
export async function readBinary(file: string): Promise<Buffer | null> {
  if (DATABASE_URL) {
    const pool = await database();
    const { rows } = await pool.query("select data from files where name = $1", [nameOf(file)]);
    return rows[0]?.data ?? null;
  }
  try {
    return await fs.readFile(file);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw err;
  }
}

/** Serialise read-modify-write cycles per file so simultaneous requests don't lose data. */
export async function withLock<T>(file: string, fn: () => Promise<T>): Promise<T> {
  const previous = state.locks.get(file) ?? Promise.resolve();
  const run = previous
    .catch(() => {})
    .then(() => {
      state.cache.delete(nameOf(file)); // modify the stored value, not a remembered one
      return fn();
    });
  state.locks.set(file, run.catch(() => {}));
  return run;
}
