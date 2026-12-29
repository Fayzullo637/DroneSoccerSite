// The site on a free host: no disk (everything in Postgres), no SMTP ports (mail over HTTP).
// Uses an in-process Postgres and a fake mail API, so nothing leaves this computer.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import fs from "node:fs/promises";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";

const APP_DIR = path.resolve(process.env.APP_DIR ?? path.join(import.meta.dirname, ".."));
const require = createRequire(path.join(APP_DIR, "package.json"));
const sharp = require("sharp");

const ADMIN = { email: "admin@test.local", password: "test-admin-pass" };
const DB_PORT = 54390;
const MAIL_PORT = 54391;

let db, dbServer, mailServer, site;
let mails = [];
let mailStatus = 201;
let nextPort = 4350;
let nextIp = 1;

const dbUp = async () => {
  dbServer = new PGLiteSocketServer({ db, port: DB_PORT, host: "127.0.0.1", maxConnections: 20 });
  await dbServer.start();
};

async function start(env = {}) {
  const url = `http://localhost:${nextPort}`;
  const child = spawn(
    process.execPath,
    [require.resolve("next/dist/bin/next"), "start", "-p", String(nextPort++)],
    {
      cwd: APP_DIR,
      stdio: process.env.DEBUG ? "inherit" : "ignore",
      env: {
        ...process.env,
        NODE_ENV: "production",
        NEXTAUTH_URL: url,
        NEXTAUTH_SECRET: "test-secret",
        ADMIN_EMAIL: ADMIN.email,
        ADMIN_PASSWORD: ADMIN.password,
        DATA_DIR: "",
        SMTP_EMAIL: "",
        SMTP_PASSWORD: "",
        DATABASE_URL: `postgresql://postgres:postgres@127.0.0.1:${DB_PORT}/postgres?sslmode=disable`,
        BREVO_API_KEY: "test-key",
        BREVO_API_URL: `http://127.0.0.1:${MAIL_PORT}/v3/smtp/email`,
        NOTIFICATION_EMAIL: "owner@test.local",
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

async function login({ email, password }) {
  const jar = new Map();
  const call = async (p, init = {}) => {
    const res = await fetch(site.url + p, {
      redirect: "manual",
      ...init,
      headers: { ...init.headers, cookie: [...jar].map(([k, v]) => `${k}=${v}`).join("; ") },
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
    headers: { "x-forwarded-for": `10.2.0.${nextIp++}` },
    body: new URLSearchParams({ csrfToken, email, password, json: "true" }),
  });
  const session = await (await call("/api/auth/session")).json();
  assert.equal(session.user?.email, email, "login failed");
  return call;
}

const photo = () =>
  sharp({ create: { width: 4000, height: 3000, channels: 3, background: "#336699" } }).jpeg().toBuffer();

async function apply(email) {
  const form = new FormData();
  const fields = {
    firstName: "Test", lastName: "Pilot", email, phone: "+998900000000", telegram: "test",
    passportNumber: "AA0000000", age: "20", experience: "none", course: "general",
  };
  for (const [k, v] of Object.entries(fields)) form.set(k, v);
  form.set("passportPhoto", new Blob([await photo()], { type: "image/jpeg" }), "p.jpg");
  return fetch(`${site.url}/api/apply`, {
    method: "POST", headers: { "x-forwarded-for": `10.3.0.${nextIp++}` }, body: form,
  });
}

const studentEmails = async () => {
  const admin = await login(ADMIN);
  return (await (await admin("/api/admin/students")).json()).map((s) => s.email);
};

before(async () => {
  db = await PGlite.create();
  await dbUp();
  mailServer = createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      if (mailStatus < 300) mails.push({ key: req.headers["api-key"], ...JSON.parse(body) });
      res.writeHead(mailStatus, { "content-type": "application/json" }).end("{}");
    });
  }).listen(MAIL_PORT, "127.0.0.1");
  site = await start();
});

after(async () => {
  await site?.stop();
  mailServer?.close();
  await dbServer?.stop();
  await db?.close();
});

test("courses shipped with the code appear on an empty database", async () => {
  assert.equal((await (await fetch(`${site.url}/api/courses`)).json()).length, 4);
});

test("an applicant is mailed a password that logs them in, and the owner is told", async () => {
  mails = [];
  assert.equal((await apply("first@test.local")).status, 201);
  const toOwner = mails.find((m) => m.to[0].email === "owner@test.local");
  const toStudent = mails.find((m) => m.to[0].email === "first@test.local");
  assert.ok(toOwner && toStudent, "both mails are sent");
  assert.equal(toStudent.key, "test-key");
  assert.equal(toStudent.sender.email, "owner@test.local");
  const password = toStudent.htmlContent.match(/Password:<\/strong>\s*([^<\s]+)/)[1];
  await login({ email: "first@test.local", password });
});

test("data survives losing the whole filesystem state", async () => {
  await site.stop();
  site = await start();
  assert.ok((await studentEmails()).includes("first@test.local"));
  for (const file of ["users.json", "applications.json", "passport-photos"]) {
    await assert.rejects(fs.access(path.join(APP_DIR, "data", file)), `${file} leaked to disk`);
  }
});

test("passport photos are kept, shrunk to save database space", async () => {
  const { rows } = await db.query("select data from files where name like 'passport-photos/%' limit 1");
  const meta = await sharp(Buffer.from(rows[0].data)).metadata();
  assert.equal(meta.format, "jpeg");
  assert.ok(meta.width <= 1600);
});

test("an application is accepted even when the mail service is down", async () => {
  mailStatus = 500;
  try {
    assert.equal((await apply("nomail@test.local")).status, 201);
  } finally {
    mailStatus = 201;
  }
});

test("videos are not accepted where they would be lost", async () => {
  const admin = await login(ADMIN);
  const res = await admin("/api/admin/upload?name=a.mp4", {
    method: "POST", headers: { "content-type": "video/mp4" }, body: "x",
  });
  assert.equal(res.status, 501);
  assert.match((await res.json()).error, /YouTube/);
});

test("keep-awake pings do not touch the database", async () => {
  assert.equal((await fetch(`${site.url}/api/health`)).status, 200);
  await dbServer.stop();
  try {
    assert.equal((await fetch(`${site.url}/api/health`)).status, 200);
  } finally {
    await dbUp();
  }
});

test("a database outage never wipes saved data", async () => {
  const before = await studentEmails();
  await dbServer.stop();
  assert.equal((await apply("outage@test.local")).status, 500);
  await dbUp();
  assert.equal((await apply("after@test.local")).status, 201);
  assert.deepEqual(await studentEmails(), [...before, "after@test.local"]);
});

test("a new version with a wrong database address is not put live", async () => {
  const broken = await start({ DATABASE_URL: "postgresql://x:x@127.0.0.1:1/x?sslmode=disable" });
  try {
    assert.equal((await fetch(`${broken.url}/api/health`)).status, 503);
  } finally {
    await broken.stop();
  }
});

test("a news picture uploaded by the admin is kept in the database, shrunk", async () => {
  const admin = await login(ADMIN);
  const form = new FormData();
  form.set("image", new Blob([await photo()], { type: "image/jpeg" }), "p.jpg");
  const res = await admin("/api/admin/news-image", { method: "POST", body: form });
  assert.equal(res.status, 201);
  const shown = await fetch(site.url + (await res.json()).image);
  assert.equal(shown.status, 200);
  const size = await sharp(Buffer.from(await shown.arrayBuffer())).metadata();
  assert.ok(size.width <= 1200 && size.height <= 1200);
});
