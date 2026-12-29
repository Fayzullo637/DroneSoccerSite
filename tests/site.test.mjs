// Black-box tests: start the built site and talk to it over HTTP.
// Run:  npm run build && node --test tests/
// APP_DIR can point at another checkout to test that one instead.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const APP_DIR = path.resolve(process.env.APP_DIR ?? path.join(import.meta.dirname, ".."));
const require = createRequire(path.join(APP_DIR, "package.json"));
const bcrypt = require("bcryptjs");

const ADMIN = { email: "admin@test.local", password: "test-admin-pass" };
const STUDENT = { email: "student@test.local", password: "test-student-pass" };

let dataDir;
let site;
let nextPort = 4310;
let nextIp = 1;

async function start(env = {}) {
  const port = nextPort++;
  const url = `http://localhost:${port}`;
  const child = spawn(
    process.execPath,
    [require.resolve("next/dist/bin/next"), "start", "-p", String(port)],
    {
      cwd: APP_DIR,
      stdio: "ignore",
      env: {
        ...process.env,
        NODE_ENV: "production",
        NEXTAUTH_URL: url,
        NEXTAUTH_SECRET: "test-secret",
        ADMIN_EMAIL: ADMIN.email,
        ADMIN_PASSWORD: ADMIN.password,
        SMTP_EMAIL: "",
        STRIPE_SECRET_KEY: "",
        DEMO_CHECKOUT: "",
        DATA_DIR: dataDir,
        ...env,
      },
    }
  );
  const exited = new Promise((r) => child.once("exit", r));
  for (let i = 0; i < 100; i++) {
    try {
      await fetch(`${url}/manifest.json`);
      return { url, stop: () => (child.kill(), exited) };
    } catch {
      await new Promise((r) => setTimeout(r, 150));
    }
  }
  child.kill();
  throw new Error("site did not start");
}

/** Log in through next-auth and return a fetch that carries the session cookie. */
async function login({ email, password }) {
  const jar = new Map();
  const call = async (p, init = {}) => {
    const res = await fetch(site.url + p, {
      redirect: "manual",
      ...init,
      headers: {
        ...init.headers,
        cookie: [...jar].map(([k, v]) => `${k}=${v}`).join("; "),
      },
    });
    for (const c of res.headers.getSetCookie()) {
      const [, k, v] = c.match(/^([^=]+)=([^;]*)/);
      jar.set(k, v);
    }
    return res;
  };
  const { csrfToken } = await (await call("/api/auth/csrf")).json();
  await call("/api/auth/callback/credentials", {
    method: "POST",
    headers: { "x-forwarded-for": `10.0.0.${nextIp++}` },
    body: new URLSearchParams({ csrfToken, email, password, json: "true" }),
  });
  const session = await (await call("/api/auth/session")).json();
  assert.equal(session.user?.email, email, "login failed");
  return call;
}

const postJson = (body) => ({
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify(body),
});

function application(email) {
  const form = new FormData();
  const fields = {
    firstName: "Test", lastName: "Pilot", email, phone: "+998900000000", telegram: "test",
    passportNumber: "AA0000000", age: "20", experience: "none", course: "general",
  };
  for (const [k, v] of Object.entries(fields)) form.set(k, v);
  form.set("passportPhoto", new Blob([new Uint8Array(1024)], { type: "image/png" }), "p.png");
  return form;
}

const readData = async (file) => JSON.parse(await fs.readFile(path.join(dataDir, file), "utf-8"));

before(async () => {
  dataDir = await fs.mkdtemp(path.join(os.tmpdir(), "dronesoccer-test-"));
  await fs.writeFile(
    path.join(dataDir, "users.json"),
    JSON.stringify([{
      id: "1", email: STUDENT.email, passwordHash: await bcrypt.hash(STUDENT.password, 4),
      name: "Student", role: "student", createdAt: new Date().toISOString(),
    }])
  );
  site = await start();
});

after(async () => {
  await site?.stop();
  await fs.rm(dataDir, { recursive: true, force: true });
});

for (const page of [
  "/", "/about-drone-soccer", "/about-team", "/competitions", "/competitions/class-20",
  "/competitions/class-40", "/competitions/drone-racing", "/lessons", "/lessons/1", "/shop",
  "/apply", "/privacy", "/terms", "/auth/login", "/admin/login",
]) {
  test(`page ${page} opens`, async () => {
    const res = await fetch(site.url + page);
    assert.equal(res.status, 200);
    assert.match(await res.text(), /Drone Soccer/i);
  });
}

test("hero photos are served and light enough for mobile", async () => {
  for (let i = 1; i <= 6; i++) {
    const res = await fetch(`${site.url}/hero/hero-${i}.jpg`);
    assert.equal(res.status, 200);
    assert.ok((await res.arrayBuffer()).byteLength < 700 * 1024, `hero-${i}.jpg is too heavy`);
  }
});

test("courses shipped with the code appear on an empty data disk", async () => {
  const courses = await (await fetch(`${site.url}/api/courses`)).json();
  assert.equal(courses.length, 4);
});

test("health check is ok when configured and fails without a secret", async () => {
  assert.equal((await fetch(`${site.url}/api/health`)).status, 200);
  const broken = await start({ NEXTAUTH_SECRET: "" });
  try {
    assert.equal((await fetch(`${broken.url}/api/health`)).status, 503);
  } finally {
    await broken.stop();
  }
});

test("admin dashboard is closed to visitors", async () => {
  const res = await fetch(`${site.url}/admin/dashboard`, { redirect: "manual" });
  assert.equal(res.status, 307);
  assert.match(res.headers.get("location"), /\/admin\/login$/);
});

test("a student cannot take a paid course for free", async () => {
  const student = await login(STUDENT);
  const res = await student("/api/purchases/demo", postJson({ courseId: "1" }));
  assert.equal(res.status, 503);
  assert.deepEqual(await (await student("/api/purchases?courseId=1")).json(), { owned: false });
});

test("simultaneous writes do not lose data", async () => {
  const student = await login(STUDENT);
  const ids = Array.from({ length: 15 }, (_, i) => `parallel-${i}`);
  await Promise.all(ids.map((lessonId) =>
    student("/api/progress", postJson({
      type: "lesson", courseId: "parallel", lessonId, watchedSeconds: 5, completed: true,
    }))
  ));
  const saved = await (await student("/api/progress?courseId=parallel")).json();
  assert.equal(saved.length, ids.length);
});

test("admin can upload a large video and play it back", async () => {
  const admin = await login(ADMIN);
  const video = new Uint8Array(15 * 1024 * 1024).fill(7);
  const res = await admin("/api/admin/upload?name=clip.mp4", {
    method: "POST", headers: { "content-type": "video/mp4" }, body: video,
  });
  assert.equal(res.status, 201);
  const { filename } = await res.json();
  const played = await admin(`/api/videos/${filename}`);
  assert.equal(played.status, 200);
  assert.equal((await played.arrayBuffer()).byteLength, video.length);
});

test("visitors cannot upload", async () => {
  const res = await fetch(`${site.url}/api/admin/upload?name=x.mp4`, {
    method: "POST", headers: { "content-type": "video/mp4" }, body: "x",
  });
  assert.equal(res.status, 401);
});

test("applications go to the data disk and survive a restart", async () => {
  const email = "applicant@test.local";
  const res = await fetch(`${site.url}/api/apply`, {
    method: "POST", headers: { "x-forwarded-for": "10.1.0.1" }, body: application(email),
  });
  assert.equal(res.status, 201);
  assert.ok((await readData("applications.json")).some((a) => a.email === email));
  assert.ok((await readData("users.json")).some((u) => u.email === email));

  await site.stop();
  site = await start();
  const admin = await login(ADMIN);
  const students = await (await admin("/api/admin/students")).json();
  assert.ok(students.some((s) => s.email === email));
});
