// News managed from the admin panel, the real logo, and what Google and Telegram see.
// Black-box like site.test.mjs: start the built site and talk to it over HTTP.
// Run:  npm run build && node --test tests/news-seo.test.mjs
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const APP_DIR = path.resolve(process.env.APP_DIR ?? path.join(import.meta.dirname, ".."));
const require = createRequire(path.join(APP_DIR, "package.json"));
const URL_ = "http://localhost:4392";
const ADMIN = { email: "admin@test.local", password: "test-admin-pass" };
const MAIN_PAGES = ["/", "/about-drone-soccer", "/about-team", "/competitions", "/lessons", "/news", "/apply", "/shop"];

let dataDir, child, exited, admin;

before(async () => {
  dataDir = await fs.mkdtemp(path.join(os.tmpdir(), "dronesoccer-news-"));
  child = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "-p", "4392"], {
    cwd: APP_DIR,
    stdio: "ignore",
    env: {
      ...process.env, NODE_ENV: "production", NEXTAUTH_URL: URL_, NEXTAUTH_SECRET: "test-secret",
      ADMIN_EMAIL: ADMIN.email, ADMIN_PASSWORD: ADMIN.password,
      SMTP_EMAIL: "", BREVO_API_KEY: "", DATABASE_URL: "", STRIPE_SECRET_KEY: "", DEMO_CHECKOUT: "",
      DATA_DIR: dataDir,
    },
  });
  exited = new Promise((r) => child.once("exit", r));
  let up = false;
  for (let i = 0; i < 100 && !up; i++) {
    try { await fetch(`${URL_}/manifest.json`); up = true; } catch { await new Promise((r) => setTimeout(r, 150)); }
  }
  assert.ok(up, "site did not start");
  admin = await login();
});

after(async () => {
  child?.kill();
  await exited;
  await fs.rm(dataDir, { recursive: true, force: true });
});

async function login() {
  const jar = new Map();
  const call = async (p, init = {}) => {
    const res = await fetch(URL_ + p, {
      redirect: "manual", ...init,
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
    method: "POST", body: new URLSearchParams({ csrfToken, ...ADMIN, json: "true" }),
  });
  return call;
}

const html = async (page, lang = "en") => (await fetch(URL_ + page, { headers: { cookie: `lang=${lang}` } })).text();
const visible = (page) =>
  page.replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ")
    .replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\s+/g, " ");
const json = (method, body) => ({ method, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
const item = (extra = {}) => ({
  date: "2027-01-15", title: { uz: "Sinov yangiligi" }, text: { uz: "Sinov matni" },
  link: "https://t.me/Dronesocceruzbekistan", ...extra,
});

// ---------- News on the site ----------

test("the four events of the team are in the news, in the right order", async () => {
  const content = visible(await html("/news"));
  const names = ["Turin Polytechnic University", "Nukus", "Sehriyo", "ICT Week", "Maker Camp", "TechnoCamp", "Cyber University", "MY5 talk show"];
  const at = names.map((n) => content.indexOf(n));
  names.forEach((n, i) => assert.ok(at[i] > -1, `missing: ${n}`));
  assert.deepEqual([...at].sort((a, b) => a - b), at, "newest first");
});

test("every news item has a picture that opens, texts in three languages and a safe link", async () => {
  const news = await (await fetch(`${URL_}/api/news`)).json();
  assert.ok(news.length >= 13);
  for (const n of news) {
    for (const lang of ["en", "uz", "ru"]) assert.ok(n.title[lang] && n.text[lang], `${n.id} ${lang}`);
    assert.match(n.link, /^https:\/\//);
    assert.ok(n.image, `no picture: ${n.id}`);
    const res = await fetch(URL_ + n.image);
    assert.equal(res.status, 200, n.image);
    assert.match(res.headers.get("content-type"), /^image\//);
  }
});

test("news dates are written in the visitor's language", async () => {
  assert.match(visible(await html("/news", "en")), /8 July 2026/);
  assert.match(visible(await html("/news", "uz")), /2026-yil 8-iyul/);
  assert.match(visible(await html("/news", "ru")), /8 июля 2026/);
  assert.match(visible(await html("/news", "uz")), /2026-yil 28–30-aprel/);
  assert.match(visible(await html("/news", "ru")), /Октябрь 2026/);
});

// ---------- News from the admin panel ----------

test("only an admin can change the news", async () => {
  for (const [method, url] of [["POST", "/api/news"], ["PUT", "/api/news"], ["DELETE", "/api/news?id=my5"]])
    assert.equal((await fetch(URL_ + url, json(method, item()))).status, 401, method);
  assert.equal((await fetch(`${URL_}/api/admin/news-image`, { method: "POST", body: new FormData() })).status, 401);
});

test("the admin adds, edits and deletes a news item", async () => {
  const created = await admin("/api/news", json("POST", item({ onHome: true })));
  assert.equal(created.status, 201);
  const { id } = await created.json();
  // written only in Uzbek: shown in Uzbek to everyone rather than hidden
  for (const lang of ["uz", "en", "ru"]) assert.match(await html("/news", lang), /Sinov yangiligi/);
  assert.match(await html("/"), /Sinov yangiligi/);

  const edited = await admin("/api/news", json("PUT", item({ id, title: { uz: "Yangi nom", en: "New name" } })));
  assert.equal(edited.status, 200);
  assert.match(await html("/news", "en"), /New name/);
  assert.match(await html("/news", "uz"), /Yangi nom/);
  assert.doesNotMatch(await html("/"), /New name|Yangi nom/);

  assert.equal((await admin(`/api/news?id=${id}`, { method: "DELETE" })).status, 200);
  assert.doesNotMatch(await html("/news", "uz"), /Yangi nom/);
  assert.equal((await admin(`/api/news?id=${id}`, { method: "DELETE" })).status, 404);
});

test("wrong news is refused", async () => {
  for (const bad of [
    { title: {} }, { title: { uz: " " } }, { text: {} }, { date: "yesterday" }, { date: "2026-02-31" },
    { endDate: "2026-01-01" }, { link: "javascript:alert(1)" }, { link: "http://" }, { image: "javascript:alert(1)" },
    { image: "//evil.example/a.jpg" }, { title: { uz: "a".repeat(201) } }, { text: { uz: "a".repeat(2001) } },
  ]) assert.equal((await admin("/api/news", json("POST", item(bad)))).status, 400, JSON.stringify(bad).slice(0, 80));
  assert.equal((await admin("/api/news", json("PUT", item({ id: "no-such" })))).status, 404);
});

test("the admin uploads a news picture and visitors see it", async () => {
  const send = (blob) => {
    const form = new FormData();
    form.set("image", blob, "a.jpg");
    return admin("/api/admin/news-image", { method: "POST", body: form });
  };
  const jpeg = await fs.readFile(path.join(APP_DIR, "public", "news-images", "2026-07-my5.jpg"));
  const res = await send(new Blob([jpeg], { type: "image/jpeg" }));
  assert.equal(res.status, 201);
  const { image } = await res.json();
  const shown = await fetch(URL_ + image);
  assert.equal(shown.status, 200);
  assert.match(shown.headers.get("content-type"), /^image\/jpeg/);
  assert.equal((await send(new Blob(["<svg onload=alert(1)>"], { type: "image/jpeg" }))).status, 400);
  for (const name of ["none.jpg", "..%2Fusers.json", "..%5Cusers.json"])
    assert.equal((await fetch(`${URL_}/api/news-image/${name}`)).status, 404, name);
});

test("the admin panel has a news page and shows the news pictures", async () => {
  assert.equal((await admin("/admin/dashboard/news")).status, 200);
  assert.equal((await admin("/news-images/2026-07-my5.jpg")).status, 200);
});

// ---------- Logo and icons ----------

test("the team's logo stands where the letters DS were", async () => {
  for (const page of ["/", "/auth/login", "/auth/forgot-password", "/admin/login"]) {
    const content = await html(page);
    // The menu shows the logo with the team's name beside it
    assert.match(content, page === "/" ? /\/icons\/logo-wide\.svg/ : /\/icons\/logo\.svg/, page);
    assert.doesNotMatch(content, />DS</, page);
  }
});

test("browser and phone icons exist", async () => {
  const manifest = await (await fetch(`${URL_}/manifest.json`)).json();
  const icons = ["/favicon.ico", "/icons/logo-full.svg", "/icons/logo-wide.svg", "/icons/favicon.svg", "/icons/icon-192.png", ...manifest.icons.map((i) => i.src)];
  for (const icon of icons) assert.equal((await fetch(URL_ + icon)).status, 200, icon);
  assert.match(await html("/"), /<link rel="icon"[^>]*favicon/);
});

// ---------- Google and Telegram ----------

test("search engines get a map of the public pages only", async () => {
  const robots = await (await fetch(`${URL_}/robots.txt`)).text();
  assert.match(robots, /Sitemap: https:\/\/dronesoccer\.uz\/sitemap\.xml/);
  for (const closed of ["/admin", "/api", "/dashboard", "/profile", "/checkout"]) assert.match(robots, new RegExp(`Disallow: ${closed}`));
  const map = await (await fetch(`${URL_}/sitemap.xml`)).text();
  const pages = [...map.matchAll(/<loc>https:\/\/dronesoccer\.uz([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
  for (const page of MAIN_PAGES) assert.ok(pages.includes(page), `not in the sitemap: ${page}`);
  for (const page of pages) assert.equal((await fetch(URL_ + page, { redirect: "manual" })).status, 200, page);
});

test("a shared link shows a title, a text and a picture", async () => {
  const meta = (page, name) => page.match(new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)"`))?.[1];
  for (const page of MAIN_PAGES) {
    const content = await html(page);
    assert.ok(meta(content, "og:title"), `${page} title`);
    assert.ok(meta(content, "og:description"), `${page} description`);
    assert.equal(meta(content, "og:image"), "https://dronesoccer.uz/icons/og.jpg", page);
    assert.equal(content.match(/<link rel="canonical" href="([^"]*)"/)?.[1].replace(/\/$/, ""), `https://dronesoccer.uz${page}`.replace(/\/$/, ""));
  }
  assert.equal((await fetch(`${URL_}/icons/og.jpg`)).status, 200);
});

test("every main page has its own title", async () => {
  for (const lang of ["en", "uz", "ru"]) {
    const titles = await Promise.all(MAIN_PAGES.map(async (p) => (await html(p, lang)).match(/<title>([^<]*)/)[1]));
    assert.equal(new Set(titles).size, titles.length, titles.join(" / "));
  }
});

// ---------- Questions ----------

test("answers to common questions are on the home page in three languages", async () => {
  for (const [lang, words] of Object.entries({
    en: ["Frequently Asked Questions", "From what age can I join?", "Do I need my own drone?"],
    uz: ["Ko‘p beriladigan savollar", "Necha yoshdan", "O‘z dronim"],
    ru: ["Частые вопросы", "С какого возраста", "свой дрон"],
  })) {
    const page = visible(await html("/", lang));
    for (const w of words) assert.equal(page.split(w).length, 2, `${lang}, once: ${w}`);
  }
});

// ---------- Pictures and video ----------

test("news cards on the home page have pictures", async () => {
  const shown = JSON.parse(await fs.readFile(path.join(APP_DIR, "data/news.json"), "utf8")).filter((n) => n.onHome);
  assert.ok(shown.length > 0);
  const page = await html("/");
  for (const item of shown) {
    assert.match(page, new RegExp(`<img[^>]*src="${item.image}"`), item.id);
    assert.equal((await fetch(URL_ + item.image)).status, 200, item.id);
  }
});

test("Kamron's video is the first thing in Team News on the home page and on the news page", async () => {
  for (const lang of ["en", "uz", "ru"])
    for (const page of ["/", "/news"]) {
      const content = await html(page, lang);
      const video = content.indexOf('data-video="/news-images/2027-01-kamron.mp4"');
      assert.ok(video > 0, `${page} ${lang}`);
      const other = content.search(/src="\/news-images\/2026-(12-turin|09-ict-week)\.jpg"/);
      assert.ok(video < other, `${page} ${lang}: the video must come first`);
    }
  const res = await fetch(`${URL_}/news-images/2027-01-kamron.mp4`, { headers: { range: "bytes=0-99" } });
  assert.equal(res.status, 206);
  assert.match(res.headers.get("content-type"), /video\/mp4/);
});

test("the home page opens with the team in Jeonju, and the team card shows Kamron with the flag", async () => {
  const home = await html("/");
  const slides = [...home.matchAll(/background-image:url\(([^)]+)\)/g)].map((m) => m[1].replace(/&quot;|["']/g, ""));
  assert.equal(slides[0], "/hero/hero-jeonju.jpg");
  const card = home.match(/<a[^>]*href="\/about-team"[^>]*>\s*<img[^>]*>/)?.[0] ?? "";
  assert.match(card, /src="\/photos\/jeonju-kamron-flag\.jpg"/);
  for (const src of ["/hero/hero-jeonju.jpg", "/photos/jeonju-kamron-flag.jpg"]) {
    const res = await fetch(URL_ + src);
    assert.equal(res.status, 200, src);
    assert.ok((await res.arrayBuffer()).byteLength < 700 * 1024, `${src} is too heavy`);
  }
});

test("the photo of the team with the drones stands next to the founders' names", async () => {
  const team = await html("/about-team");
  const photo = team.indexOf('src="/photos/jeonju-team-balls.jpg"');
  const names = team.indexOf("founded in 2025 by Umid Atoyev and Kamron Ilyosov");
  assert.ok(photo > 0 && names > photo, `${photo} ${names}`);
  assert.doesNotMatch(team.slice(photo, names), /<\/section>/);
  assert.equal(team.split('src="/photos/jeonju-team-balls.jpg"').length, 2, "the same photo must not repeat on the page");
});

test("the news about Jeonju shows the team with Kamron", async () => {
  const news = await (await fetch(`${URL_}/api/news`)).json();
  assert.equal(news.find((n) => n.id === "fida-2025").image, "/photos/jeonju-team-flags.jpg");
});

test("a video survives an edit in the admin panel, and only the site's own videos are taken", async () => {
  const own = "/news-images/2027-01-kamron.mp4";
  const created = await (await admin("/api/news", json("POST", item({ video: own })))).json();
  assert.equal(created.video, own);
  const edited = await (await admin("/api/news", json("PUT", { ...created, title: { en: "Edited" } }))).json();
  assert.equal(edited.video, own);
  for (const video of ["https://example.com/a.mp4", "//example.com/a.mp4", "javascript:alert(1)", "/a.exe"])
    assert.equal((await admin("/api/news", json("POST", item({ video })))).status, 400, video);
  assert.equal((await admin(`/api/news?id=${created.id}`, { method: "DELETE" })).status, 200);
});

test("the team page shows the team photo, not a placeholder", async () => {
  for (const lang of ["en", "uz", "ru"]) {
    const page = await html("/about-team", lang);
    const src = page.match(/<img[^>]*src="(\/team\/team-photo\.jpg)"/)?.[1];
    assert.ok(src, lang);
    assert.equal((await fetch(URL_ + src)).status, 200);
    assert.doesNotMatch(visible(page), /coming soon|tez orada qo‘yiladi|скоро появится/);
  }
});

test("the page about drone soccer plays a video, not a placeholder", async () => {
  for (const lang of ["en", "uz", "ru"]) {
    const page = await html("/about-drone-soccer", lang);
    assert.match(page, /<iframe[^>]*src="https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]{11}/, lang);
    assert.doesNotMatch(page, /Video content coming soon|Video tez orada|Видео скоро/);
  }
});

test("our projects are shown with pictures of the real sites", async () => {
  for (const page of ["/", "/lessons"]) {
    const content = await html(page);
    for (const src of ["/projects/parvoz.jpg", "/projects/dronchi.jpg"]) {
      assert.ok(content.includes(`src="${src}"`), `${page}: ${src}`);
      const res = await fetch(URL_ + src);
      assert.equal(res.status, 200, src);
      assert.match(res.headers.get("content-type"), /image\/jpeg/);
    }
  }
});

test("the numbers on the home page tell the team's path in order", async () => {
  const content = visible(await html("/"));
  const start = content.indexOf("Drone Soccer by the Numbers");
  assert.ok(start > 0);
  const places = ["2025", "TOP-8", "1st place", "30+"].map((s) => content.indexOf(s, start));
  assert.ok(places.every((p) => p > start), places.join());
  assert.deepEqual(places, [...places].sort((a, b) => a - b));
});

test("no page has the plain blue-to-red band any more", async () => {
  for (const page of [...MAIN_PAGES, "/competitions/class-40", "/competitions/class-20", "/competitions/drone-racing"]) {
    assert.doesNotMatch(await html(page), /<(section|div)[^>]*bg-gradient-to-r from-primary-blue to-primary-red/, page);
  }
});

test("every page opens with a real photo, and all photos load", async () => {
  const photos = new Set();
  const pages = ["/about-drone-soccer", "/about-team", "/lessons", "/apply", "/competitions", "/news", "/shop", "/auth/login",
    "/competitions/class-40", "/competitions/class-20", "/competitions/drone-racing"];
  for (const page of ["/", ...pages]) {
    const found = (await html(page)).match(/\/photos\/[\w-]+\.jpg/g) ?? [];
    assert.ok(found.length > 0, page);
    found.forEach((src) => photos.add(src));
  }
  for (const src of photos) assert.equal((await fetch(URL_ + src)).status, 200, src);
});

test("each competition of 2025 shows its own winners and our place", async () => {
  const page = await html("/about-drone-soccer");
  assert.doesNotMatch(page, /<table/);
  const lists = [...page.matchAll(/<ol[^>]*data-winners="([^"]+)"[\s\S]*?<\/ol>/g)].map(([list, name]) =>
    [name, ...[...list.matchAll(/<li[\s\S]*?<\/li>/g)].map(([li]) => visible(li).replace(/\s+/g, " ").trim())]);
  assert.deepEqual(lists, [
    ["fida-40", "1 South Korea", "2 China", "3 Singapore", "Uzbekistan TOP-8"],
    ["fida-20", "1 Japan", "2 South Korea", "3 Malaysia", "Uzbekistan Round of 16"],
    ["fai-40", "1 China, team 2", "2 China, team 1", "3 South Korea, team 1", "Uzbekistan Group stage"],
    ["fai-20", "1 China, team 1", "2 China, team 2", "3 South Korea, team 1", "Uzbekistan Round of 16"],
  ]);
  for (const [src] of page.matchAll(/\/flags\/\w+\.svg/g)) assert.equal((await fetch(URL_ + src)).status, 200, src);
});

test("the buttons on the first screen are one solid colour", async () => {
  const hero = (await html("/")).match(/<a[^>]*>[^<]*(Join Our Team|Explore Courses)[^<]*<\/a>/g)?.slice(0, 2) ?? [];
  assert.equal(hero.length, 2);
  hero.forEach((link) => assert.doesNotMatch(link, /gradient/));
});

test("every course is shown with a photo", async () => {
  const courses = (await html("/lessons")).match(/<article[\s\S]*?<\/article>/g) ?? [];
  assert.equal(courses.length, 4);
  const photos = courses.map((course) => course.match(/<img[^>]*src="(\/photos\/[\w-]+\.jpg)"/)?.[1]);
  assert.equal(new Set(photos.filter(Boolean)).size, 4, photos.join());
});

test("Class 40, Class 20 and racing are shown with photos, not coloured boxes", async () => {
  const page = await html("/competitions");
  for (const id of ["class40", "class20", "racing"]) {
    const section = page.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?</section>`))?.[0] ?? "";
    assert.match(section, /<img[^>]*src="\/photos\/[\w-]+\.jpg"/, id);
    assert.doesNotMatch(section, /bg-gradient/, id);
  }
});

test("the partners' logos run at the top of the public pages", async () => {
  const names = ["Robototexnika va muhandislik assotsiatsiyasi", "Turin Polytechnic University in Tashkent",
    "Yoshlar ishlari agentligi"];
  for (const page of [...MAIN_PAGES, "/competitions/class-40"]) {
    const content = await html(page);
    const bar = content.match(/<section[^>]*data-partners[\s\S]*?<\/section>/)?.[0] ?? "";
    assert.ok(content.indexOf("data-partners") < content.indexOf("<nav"), `${page}: above the menu`);
    const [real, copy] = bar.match(/<ul[\s\S]*?<\/ul>/g) ?? [];
    names.forEach((name) => assert.ok(real?.includes(`alt="${name}`), `${page}: ${name}`));
    assert.match(copy ?? "", /^<ul[^>]*aria-hidden="true"/, `${page}: the copy is hidden from screen readers`);
    assert.equal(real.match(/<img/g).length, copy.match(/<img/g).length);
    for (const [, src] of real.matchAll(/src="([^"]+)"/g)) {
      const res = await fetch(URL_ + src);
      assert.equal(res.status, 200, src);
      assert.match(res.headers.get("content-type"), /^image\//, src);
    }
  }
  assert.ok(!(await html("/auth/login")).includes("data-partners"));
});

test("the 2026 title says how many countries played and who came second", async () => {
  for (const page of ["/about-team", "/competitions"]) {
    assert.ok(visible(await html(page)).includes("10 countries, 2nd place: China"), page);
    assert.ok(visible(await html(page, "uz")).includes("10 ta davlat, 2-o‘rin: Xitoy"), `${page} uz`);
    assert.ok(visible(await html(page, "ru")).includes("10 стран, 2-е место: Китай"), `${page} ru`);
  }
});

test("the site says how many people the team has taught", async () => {
  for (const page of ["/", "/about-team"]) {
    for (const [lang, students, military] of [["en", "2,000", "military"], ["uz", "2000", "harbiy"], ["ru", "2000", "военн"]]) {
      const content = visible(await html(page, lang));
      assert.ok(content.includes(students) && content.includes(military), `${page} ${lang}`);
    }
  }
});

test("the partners' logos fill wide screens, always move and never show a scrollbar", async () => {
  const page = await html("/");
  const bar = page.match(/<section[^>]*data-partners[\s\S]*?<\/section>/)[0];
  assert.ok(bar.match(/<ul/g).length >= 5, "enough copies for a wide screen");
  assert.ok(!bar.includes("100vw"), "logos keep an even distance instead of spreading over the screen");
  let css = "";
  for (const [href] of page.matchAll(/\/_next\/static\/[^"]+\.css/g)) css += await (await fetch(URL_ + href)).text();
  assert.match(css, /\.partners-track[^{]*\{[^}]*animation:/);
  assert.doesNotMatch(css, /\.partners\s*\{[^}]*overflow(-x)?:\s*auto/);
  assert.doesNotMatch(css, /\.partners-track\s*\{[^}]*animation:\s*none/);
});

test("each partner's logo opens that partner's own site in a new tab", async () => {
  const bar = (await html("/")).match(/<section[^>]*data-partners[\s\S]*?<\/section>/)[0];
  assert.doesNotMatch(bar, /FIDA|FAI/, "the owner took these two off the bar");
  const lists = bar.match(/<ul[\s\S]*?<\/ul>/g);
  const links = (list) => [...list.matchAll(/<a [^>]*>/g)].map(([a]) => a);
  const hosts = ["uzrobotics.org", "turin.uz", "yoshlar.gov.uz"];
  for (const list of lists) {
    assert.deepEqual(links(list).map((a) => new URL(a.match(/href="([^"]+)"/)[1]).host), hosts);
    links(list).forEach((a) => assert.match(a, /target="_blank"/) || assert.match(a, /rel="[^"]*noopener/));
  }
  links(lists[0]).forEach((a) => assert.doesNotMatch(a, /tabindex/i));
  lists.slice(1).forEach((list) => links(list).forEach((a) => assert.match(a, /tabindex="-1"/i, "copies are skipped by the keyboard")));
});
