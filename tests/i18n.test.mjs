// The site speaks English by default and can be switched to Uzbek or Russian.
// Black-box like site.test.mjs: start the built site and read its pages.
// Run:  npm run build && node --test tests/i18n.test.mjs
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const APP_DIR = path.resolve(process.env.APP_DIR ?? path.join(import.meta.dirname, ".."));
const require = createRequire(path.join(APP_DIR, "package.json"));
const URL_ = "http://localhost:4391";
const PAGES = [
  "/", "/about-team", "/about-drone-soccer", "/competitions", "/competitions/class-20", "/competitions/class-40",
  "/competitions/drone-racing", "/news", "/lessons", "/apply", "/shop", "/privacy", "/terms", "/auth/login",
  "/auth/forgot-password",
];

let dataDir, child, exited;

before(async () => {
  dataDir = await fs.mkdtemp(path.join(os.tmpdir(), "dronesoccer-i18n-"));
  child = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "-p", "4391"], {
    cwd: APP_DIR,
    stdio: "ignore",
    env: {
      ...process.env, NODE_ENV: "production", NEXTAUTH_URL: URL_, NEXTAUTH_SECRET: "test-secret",
      ADMIN_EMAIL: "admin@test.local", ADMIN_PASSWORD: "test-admin-pass",
      SMTP_EMAIL: "", BREVO_API_KEY: "", DATABASE_URL: "", STRIPE_SECRET_KEY: "", DEMO_CHECKOUT: "",
      DATA_DIR: dataDir,
    },
  });
  exited = new Promise((r) => child.once("exit", r));
  for (let i = 0; i < 100; i++) {
    try { await fetch(`${URL_}/manifest.json`); return; } catch { await new Promise((r) => setTimeout(r, 150)); }
  }
  throw new Error("site did not start");
});

after(async () => {
  child?.kill();
  await exited;
  await fs.rm(dataDir, { recursive: true, force: true });
});

const get = (page, lang) =>
  fetch(URL_ + page, { redirect: "manual", headers: lang ? { cookie: `lang=${lang}` } : {} });
const html = async (page, lang) => (await get(page, lang)).text();
const text = async (page, lang) =>
  (await html(page, lang))
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, " ")
    .replace(/<!--.*?-->/g, "")
    .replace(/<[^>]+>/g, "|")
    .replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
const dictionary = async (lang) => JSON.parse(await fs.readFile(path.join(APP_DIR, "locales", `${lang}.json`), "utf-8"));

test("English is the default, also for an unknown choice", async () => {
  for (const lang of [undefined, "xx"]) {
    const page = await html("/about-team", lang);
    assert.match(page, /<html lang="en"/);
    assert.match(page, /Team Members/);
  }
});

test("Uzbek and Russian pages are in that language", async () => {
  const uz = await html("/about-team", "uz");
  assert.match(uz, /<html lang="uz"/);
  assert.match(uz, /Jamoa a[’ʼ'‘]zolari/i);
  const ru = await html("/about-team", "ru");
  assert.match(ru, /<html lang="ru"/);
  assert.match(ru, /Участники команды/);
});

test("a language link remembers the choice and opens the same page", async () => {
  const res = await get("/uz/about-team?a=1");
  assert.ok([302, 303, 307].includes(res.status));
  assert.equal(new URL(res.headers.get("location"), URL_).href, `${URL_}/about-team?a=1`);
  assert.match(res.headers.get("set-cookie"), /lang=uz/);
  assert.equal(new URL((await get("/ru")).headers.get("location"), URL_).href, `${URL_}/`);
  assert.match((await get("/en/shop", "ru")).headers.get("set-cookie"), /lang=en/);
});

test("a language link cannot lead to another site", async () => {
  for (const page of ["/uz//evil.example", "/uz/%2Fevil.example", "/uz/\\evil.example"]) {
    const location = (await get(page)).headers.get("location");
    if (location) assert.equal(new URL(location, URL_).origin, URL_, page);
  }
});

test("every page offers the three languages", async () => {
  for (const page of PAGES) {
    const content = await html(page);
    for (const lang of ["en", "uz", "ru"])
      assert.ok(content.includes(`href="/${lang}${page === "/" ? "" : page}"`), `${lang} link on ${page}`);
  }
});

test("both dictionaries cover the same texts and keep their placeholders", async () => {
  const [uz, ru] = [await dictionary("uz"), await dictionary("ru")];
  assert.deepEqual(Object.keys(uz).sort(), Object.keys(ru).sort());
  const names = (s) => (s.match(/\{\w+\}/g) ?? []).sort().join();
  for (const dict of [uz, ru])
    for (const [en, translated] of Object.entries(dict)) {
      assert.ok(translated.trim(), `empty: "${en}"`);
      assert.equal(names(translated), names(en), `placeholders: "${en}"`);
    }
});

test("every text the code translates is in the dictionaries", async () => {
  const uz = await dictionary("uz");
  const missing = new Set();
  for (const dir of ["app", "components", "lib"])
    for (const file of await fs.readdir(path.join(APP_DIR, dir), { recursive: true })) {
      if (!/\.tsx?$/.test(file)) continue;
      const code = await fs.readFile(path.join(APP_DIR, dir, file), "utf-8");
      for (const [, literal] of code.matchAll(/\bt\(\s*("(?:[^"\\]|\\.)*")/g))
        if (!(JSON.parse(literal) in uz)) missing.add(`${file}: ${literal}`);
    }
  assert.deepEqual([...missing], []);
});

test("no English text is left on the Uzbek and Russian pages", async () => {
  for (const lang of ["uz", "ru"]) {
    const changed = Object.entries(await dictionary(lang)).filter(([en, to]) => en.length > 3 && en !== to);
    for (const page of PAGES) {
      const parts = new Set((await text(page, lang)).split("|").map((s) => s.trim()));
      const left = changed.map(([en]) => en).filter((en) => parts.has(en));
      assert.deepEqual(left, [], `${lang} ${page}`);
    }
  }
});

test("course and lesson texts are translated too", async () => {
  const uz = await dictionary("uz");
  const read = async (f) => JSON.parse(await fs.readFile(path.join(APP_DIR, "data", f), "utf-8"));
  const texts = [];
  const collect = (o) => {
    for (const [k, v] of Object.entries(o))
      if (typeof v === "string") { if (["title", "description", "subtitle", "duration", "level"].includes(k)) texts.push(v); }
      else if (v && typeof v === "object") collect(v);
  };
  collect(await read("courses.json"));
  collect(await read("lessons.json"));
  assert.ok(texts.length > 20);
  assert.deepEqual([...new Set(texts)].filter((s) => s && !(s in uz)), []);
});

test("the team's simulator and learning platform are on the home page in every language", async () => {
  for (const lang of ["en", "uz", "ru"]) {
    const page = await html("/", lang);
    for (const s of ["https://parvoz-sim.uz", "https://dronchi-v2.vercel.app", "Parvoz", "Dronchi"])
      assert.ok(page.includes(s), `${s} (${lang})`);
  }
});
