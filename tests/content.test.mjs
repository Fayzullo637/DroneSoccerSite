// What the site says about the team and the sport, and what the application form asks for.
// Black-box like site.test.mjs: start the built site and read its pages.
// Run:  npm run build && node --test tests/content.test.mjs
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const APP_DIR = path.resolve(process.env.APP_DIR ?? path.join(import.meta.dirname, ".."));
const require = createRequire(path.join(APP_DIR, "package.json"));
const URL_ = "http://localhost:4390";

let dataDir, child, exited;
let nextIp = 1;

before(async () => {
  dataDir = await fs.mkdtemp(path.join(os.tmpdir(), "dronesoccer-content-"));
  child = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "-p", "4390"], {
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

const html = async (page) => (await fetch(URL_ + page)).text();

/** The page as a visitor reads it: no scripts, no tags, single spaces. */
const text = async (page) =>
  (await html(page))
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, " ")
    .replace(/<!--.*?-->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");

function says(content, { yes = [], no = [] }) {
  for (const s of yes) assert.ok(content.includes(s), `missing: "${s}"`);
  for (const s of no) assert.ok(!content.includes(s), `still there: "${s}"`);
}

// ---------- 1. Application form ----------

function application(fields) {
  const form = new FormData();
  for (const [k, v] of Object.entries({
    firstName: "Test", lastName: "Pilot", email: `a${nextIp}@test.local`, telegram: "test",
    age: "20", experience: "none", course: "general", ...fields,
  })) if (v !== undefined) form.set(k, v);
  return fetch(`${URL_}/api/apply`, {
    method: "POST", headers: { "x-forwarded-for": `10.4.0.${nextIp++}` }, body: form,
  });
}
const saved = async (email) =>
  JSON.parse(await fs.readFile(path.join(dataDir, "applications.json"), "utf-8")).find((a) => a.email === email);

test("the form does not ask for a passport", async () => {
  assert.doesNotMatch(await html("/apply"), /passport/i);
});

test("an application without a passport is accepted", async () => {
  assert.equal((await application({ email: "nopass@test.local" })).status, 201);
  assert.ok(await saved("nopass@test.local"));
});

test("passport data is not kept even if somebody sends it", async () => {
  const res = await application({
    email: "oldform@test.local", passportNumber: "AA0000000",
    passportPhoto: new Blob([new Uint8Array(1024)], { type: "image/png" }),
  });
  assert.equal(res.status, 201);
  assert.doesNotMatch(JSON.stringify(await saved("oldform@test.local")), /passport|AA0000000/i);
  await assert.rejects(fs.access(path.join(dataDir, "passport-photos")));
});

test("one way to reach the applicant is enough, none is refused", async () => {
  assert.equal((await application({ telegram: undefined, phone: "+998900000000" })).status, 201);
  assert.equal((await application({ telegram: undefined })).status, 400);
});

test("under 18 needs a parent's contact and consent", async () => {
  const parent = { guardianName: "Parent", guardianPhone: "+998900000001", guardianConsent: "yes" };
  assert.equal((await application({ age: "14" })).status, 400);
  assert.equal((await application({ age: "14", ...parent, guardianConsent: undefined })).status, 400);
  assert.equal((await application({ age: "14", email: "minor@test.local", ...parent })).status, 201);
  assert.equal((await saved("minor@test.local")).guardianName, "Parent");
});

test("the privacy page explains parental consent", async () => {
  says((await text("/privacy")).toLowerCase(), { yes: ["parent", "under 18"], no: ["passport"] });
});

// ---------- 2. Team ----------

test("team page shows the real team and results", async () => {
  says(await text("/about-team"), {
    yes: [
      "Umid Atoyev", "Ibrohim Anvarov", "Umid Tojimahammatov", "Elyor Maksudov", "Stanislav Smirnov",
      "Saidalo Saidbaxramov", "Jasurbek Matboboyev", "2025",
      "Shanghai Cooperation Organisation", "Tashkent", "TOP-8", "Jeonju", "Round of 16", "Shanghai 2025",
    ],
    no: [
      "Alex Johnson", "Sarah Chen", "Marcus Rodriguez", "Emma Williams", "David Kim", "Sofia Martinez",
      "James Anderson", "Lisa Thompson", "National Champions", "Top 5 Global", "500+",
    ],
  });
});

test("the invented team profiles are gone from the public address", async () => {
  assert.deepEqual(await (await fetch(`${URL_}/api/team`)).json(), []);
});

test("events the owner left out are nowhere", async () => {
  for (const page of ["/", "/about-team", "/competitions", "/about-drone-soccer"])
    says(await text(page), { no: ["ASPAN", "Aspan", "Long Beach", "Macau"] });
});

// ---------- 3. Home page ----------

test("home page has real facts instead of invented numbers and reviews", async () => {
  says(await text("/"), {
    yes: ["Uzbekistan", "1st place", "TOP-8", "30+", "2025", "MY5", "TechnoCamp", "ICT Week"],
    no: [
      "500+", "10K+", "50+", "What Our Students Say", "Alex M.", "Sarah K.", "Daniel T.", "200+",
      "4.8", "95%", "over 200 students",
    ],
  });
});

// ---------- 4. Header and footer ----------

test("footer links lead to the team's real accounts", async () => {
  const page = await html("/");
  says(page, {
    yes: ["https://www.instagram.com/dronesocceruzbekistan/", "https://t.me/Dronesocceruzbekistan"],
    no: ['href="#"', "(555)", "Facebook", "Twitter", "/sponsors/", "Sponsor 1"],
  });
  assert.match(page, /<title>Drone Soccer Uzbekistan/);
});

// ---------- 5. Courses ----------

test("no lesson points to the joke video", async () => {
  for (const file of ["lessons.json", "intro-video.json"])
    assert.doesNotMatch(await fs.readFile(path.join(APP_DIR, "data", file), "utf-8"), /dQw4w9WgXcQ/);
});

test("courses are not offered for sale", async () => {
  const courses = await (await fetch(`${URL_}/api/courses`)).json();
  assert.ok(courses.every((c) => c.onSale === false));
  says(await text("/lessons"), {
    no: ["World-class", "professional-grade arenas", "recognized internationally", "score with the ball"],
  });
});

test("lesson texts do not teach a separate ball or passing", async () => {
  const lessons = await fs.readFile(path.join(APP_DIR, "data", "lessons.json"), "utf-8");
  assert.doesNotMatch(lessons, /with the ball|quick-pass/i);
});

test("the certificate does not claim to be authorised", async () => {
  const route = path.join(APP_DIR, "app/api/certificate/[courseId]/route.ts");
  assert.doesNotMatch(await fs.readFile(route, "utf-8"), /Authorized Certificate/);
});

// ---------- 6. Shop ----------

test("invented products are not for sale", async () => {
  assert.deepEqual(await (await fetch(`${URL_}/api/products`)).json(), []);
});

// ---------- 7-9. Competitions ----------

test("competitions page lists real 2027 events and the team's results", async () => {
  says(await text("/competitions"), {
    yes: ["2027", "Jersey City", "Baku", "FAI World Drone Soccer Championship", "FIDA World Cup", "TOP-8"],
    no: ["Spring Championship", "World Cup Qualifiers", "Racing Grand Prix", "80 km/h", "100+ km/h"],
  });
});

test("Class 20 page gives the FAI and FIDA rules", async () => {
  says(await text("/competitions/class-20"), {
    yes: ["F9A-B", "300 g", "110 g", "6 x 3 x 3 m", "8 x 4 x 3 m", "Striker"],
    no: ["IDSA", "400 grams", "2S-3S", "10m", "2 strikers", "sudden death", "Swiss", "5.8 GHz", "Ages 8-12"],
  });
});

test("Class 40 page gives the FAI and FIDA rules", async () => {
  says(await text("/competitions/class-40"), {
    yes: ["F9A-A", "1.2 kg", "1.1 kg", "14 x 7 x 5 m", "Guide", "Libero", "Sweeper", "Keeper"],
    no: ["IDSA", "16m", "3 strikers", "golden goal", "top 32", "Quarterly", "Best-of-three"],
  });
});

// ---------- 10-11. About the sport, racing ----------

test("the page about the sport has sourced facts only", async () => {
  says(await text("/about-drone-soccer"), {
    yes: ["2016", "Jeonju", "FAI", "FIDA", "Striker", "33 countries", "46 teams"],
    no: ["500+", "10K+", "85%", "92%", "78%", "Tournament Results 2024", "50+"],
  });
});

test("the racing page does not cite a league that closed or invented limits", async () => {
  says(await text("/competitions/drone-racing"), {
    yes: ["F9U"],
    no: ["DRL", "Drone Racing League", "100 mph", "30-60 minute", "800 grams"],
  });
});

// ---------- Photos of the team and who takes the orders ----------
test("every team member has a photo that opens and is light", async () => {
  const page = await (await fetch(`${URL_}/about-team`)).text();
  for (const name of ["Umid Atoyev", "Ibrohim Anvarov", "Umid Tojimahammatov", "Elyor Maksudov", "Stanislav Smirnov",
    "Saidalo Saidbaxramov", "Jasurbek Matboboyev"]) {
    const tag = page.match(/<img[^>]*>/g)?.find((t) => t.includes(`alt="${name}"`));
    assert.ok(tag, `no photo of ${name}`);
    const res = await fetch(URL_ + tag.match(/src="([^"]+)"/)[1]);
    assert.equal(res.status, 200, name);
    assert.match(res.headers.get("content-type"), /^image\//);
    assert.ok((await res.arrayBuffer()).byteLength < 120_000, `${name}: photo is too heavy`);
  }
});

test("Amir is on the team page with a light photo and no age", async () => {
  const page = await (await fetch(`${URL_}/about-team`)).text();
  const tag = page.match(/<img[^>]*>/g)?.find((t) => /alt="Amir\b/.test(t));
  assert.ok(tag, "no photo of Amir");
  const res = await fetch(URL_ + tag.match(/src="([^"]+)"/)[1]);
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type"), /^image\//);
  assert.ok((await res.arrayBuffer()).byteLength < 120_000, "photo is too heavy");
  assert.doesNotMatch(page, /Junior|years old/i);
});

test("the team was founded in 2025 by Umid Atoyev and Kamron Ilyosov, in three languages", async () => {
  const sentence = {
    en: "The team was founded in 2025 by Umid Atoyev and Kamron Ilyosov.",
    uz: "Jamoaga 2025-yilda Umid Atoyev va Kamron Ilyosov asos solgan.",
    ru: "Команду основали Умид Атоев и Камрон Ильёсов в 2025 году.",
  };
  for (const [lang, words] of Object.entries(sentence)) {
    const load = async (page) => (await fetch(URL_ + page, { headers: { cookie: `lang=${lang}` } })).text();
    const team = await load("/about-team");
    assert.ok(team.includes(words), lang);
    for (const page of [team, await load("/")])
      assert.doesNotMatch(page.replace(/<script[\s\S]*?<\/script>/g, ""), /\b2024\b/, lang);
  }
});

test("Kamron Ilyosov is the second card, with a light photo and the role of co-founder", async () => {
  const page = await (await fetch(`${URL_}/about-team`)).text();
  const cards = [...page.matchAll(/<img[^>]*src="(\/team\/[\w-]+\.webp)"[^>]*>/g)].map((m) => m[0]);
  assert.match(cards[1], /alt="Kamron Ilyosov"/);
  const photo = await fetch(URL_ + cards[1].match(/src="([^"]+)"/)[1]);
  assert.equal(photo.status, 200);
  assert.ok((await photo.arrayBuffer()).byteLength < 120_000, "photo is too heavy");
  says(await text("/about-team"), { yes: ["Co-founder"], no: ["Komron", "Ilyasov"] });
});

test("the team cards stand in the owner's order", async () => {
  const page = await (await fetch(`${URL_}/about-team`)).text();
  const names = [...page.matchAll(/<img[^>]*src="\/team\/[\w-]+\.webp"[^>]*>/g)].map((m) => m[0].match(/alt="([^"]+)"/)[1]);
  assert.deepEqual(names, ["Umid Atoyev", "Kamron Ilyosov", "Ibrohim Anvarov", "Umid Tojimahammatov", "Elyor Maksudov",
    "Amir Gofurov", "Stanislav Smirnov", "Jasurbek Matboboyev", "Saidalo Saidbaxramov", "Fayzullo Lutfullayev"]);
});

test("Fayzullo Lutfullayev is a drone pilot with a light photo", async () => {
  const page = await (await fetch(`${URL_}/about-team`)).text();
  const card = page.slice(page.indexOf('alt="Fayzullo Lutfullayev"'));
  assert.match(card.slice(0, card.indexOf("</section>")).replace(/<[^>]+>/g, " "), /Fayzullo Lutfullayev\s+Drone pilot/);
  const photo = await fetch(`${URL_}/team/fayzullo-lutfullayev.webp`);
  assert.equal(photo.status, 200);
  assert.ok((await photo.arrayBuffer()).byteLength < 120_000, "photo is too heavy");
});

test("the team page shows the team in Jeonju: two photos and a clip that plays", async () => {
  const page = await (await fetch(`${URL_}/about-team`)).text();
  for (const src of ["/photos/jeonju-team-balls.jpg", "/photos/jeonju-team-flags.jpg"]) {
    assert.ok(page.includes(`src="${src}"`), src);
    const res = await fetch(URL_ + src);
    assert.equal(res.status, 200, src);
    assert.ok((await res.arrayBuffer()).byteLength < 400_000, `${src} is too heavy`);
  }
  const clip = page.match(/data-video="([^"]+)"/)?.[1];
  assert.ok(clip, "no clip");
  const res = await fetch(URL_ + clip, { headers: { range: "bytes=0-99" } });
  assert.equal(res.status, 206, "phones need the video in parts");
  assert.match(res.headers.get("content-type"), /video\/mp4/);
});

test("shop orders go to @atoyevu", async () => {
  const shop = await fs.readFile(path.join(APP_DIR, "app/shop/page.tsx"), "utf-8");
  assert.match(shop, /t\.me\/atoyevu\?text=/);
  for (const file of ["app/shop/page.tsx", "locales/uz.json", "locales/ru.json"])
    assert.doesNotMatch(await fs.readFile(path.join(APP_DIR, file), "utf-8"), /teshabayev/, file);
});

// ---------- LinkedIn, contact and all the news ----------
test("footer has LinkedIn, and the contact in Telegram is @atoyevu", async () => {
  const footer = (await html("/")).match(/<footer[\s\S]*<\/footer>/)[0];
  assert.match(footer, /href="https:\/\/www\.linkedin\.com\/company\/dronesoccer-uzbekistan\/"/);
  assert.match(footer, /href="https:\/\/t\.me\/atoyevu"/);
  assert.match(footer, /Telegram: @atoyevu/);
  assert.doesNotMatch(footer, /Telegram: @Dronesocceruzbekistan/);
});

test("all news page lists old and new news, newest first", async () => {
  assert.match(await html("/"), /href="\/news"/);
  const page = await text("/news");
  const order = ["Nukus", "ICT Week", "TechnoCamp", "MY5", "1st place", "Kelajak muhandislari",
    "FAI World Drone Soccer Championship", "FIDA World Cup"];
  const places = order.map((word) => page.indexOf(word));
  assert.ok(places.every((p) => p > 0), `missing: ${order.filter((_, i) => places[i] < 0)}`);
  assert.deepEqual(places, [...places].sort((a, b) => a - b), "newest must come first");
  assert.doesNotMatch(page, /ASPAN|Long Beach|Macau/i);
});

test("the footer shows the owner's email", async () => {
  const footer = (await html("/")).match(/<footer[\s\S]*<\/footer>/)[0];
  assert.match(footer, /uatoyev7@gmail\.com/);
  assert.doesNotMatch(footer, /info@dronesoccer\.com/);
});
