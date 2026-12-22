import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { makePage } from "../build/render-page.mjs";

const root = new URL("../dist/", import.meta.url);
const read = (file) => readFile(new URL(file, root), "utf8");
const [en, bn, robots, sitemap, manifest, js, headers] = await Promise.all([
  read("index.html"), read("bn/index.html"), read("robots.txt"), read("sitemap.xml"), read("site.webmanifest"), read("assets/app.js"), read("_headers"),
]);
const cssName = en.match(/href="assets\/(app\.[a-f0-9]+\.css)"/)[1];
const css = await read(`assets/${cssName}`);
const banglaContent = JSON.parse(await readFile(new URL("../content/bn.json", import.meta.url), "utf8"));
const allowedLatin = new Set(["Zunahr", "WhatsApp", "English", "health", "zunahr", "com"]);
const collectStrings = (value) => Object.values(value).flatMap((item) => item && typeof item === "object" ? collectStrings(item) : [String(item)]);
const unexpectedLatin = collectStrings(Object.fromEntries(Object.entries(banglaContent).filter(([key]) => key !== "meta")))
  .flatMap((value) => value.match(/[A-Za-z]{3,}/g) || []).filter((word) => !allowedLatin.has(word));
assert.deepEqual([...new Set(unexpectedLatin)], []);
assert.match(en, /<html lang="en-BD">/);
assert.match(bn, /<html lang="bn-BD">/);
assert.match(en, /href="https:\/\/health\.zunahr\.com\/"/);
assert.match(bn, /href="https:\/\/health\.zunahr\.com\/bn\/"/);
assert.match(en, /hreflang="bn-BD"/); assert.match(bn, /hreflang="en-BD"/);
assert.match(en, /href="\/bn\/" hreflang="bn"/);
assert.match(bn, /href="\/" hreflang="en"/);
assert.match(en, /class="site-header__brand" href="\/"/);
assert.match(bn, /class="site-header__brand" href="\/bn\/"/);
for (const html of [en, bn]) {
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1);
  assert.match(html, /id="privacy"/);
  assert.match(html, /id="contact"/);
  assert.equal((html.match(/id="privacy"/g) || []).length, 1);
  assert.equal((html.match(/id="contact"/g) || []).length, 1);
  assert.match(html, /id="site-navigation"/);
  assert.doesNotMatch(html, /wa\.me\//);
  assert.doesNotMatch(html, /<form\b|<input\b|<textarea\b|placeholder|\[Role\]|free trial|HIPAA|SOC\s*2/i);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
  assert.equal(new Set(ids).size, ids.length, "Duplicate HTML IDs found");
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), `Broken internal anchor #${id}`);
  for (const [, asset] of html.matchAll(/(?:href|src)="((?:\.\.\/)?assets\/[^"#?]+)"/g)) {
    const resolved = path.posix.normalize(path.posix.join(html === en ? "." : "bn", asset));
    await access(new URL(`../dist/${resolved}`, import.meta.url));
  }
  for (const [, candidates] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const candidate of candidates.split(",")) {
      const asset = candidate.trim().split(/\s+/)[0];
      const resolved = path.posix.normalize(path.posix.join(html === en ? "." : "bn", asset));
      await access(new URL(`../dist/${resolved}`, import.meta.url));
    }
  }
}
for (const [, asset] of css.matchAll(/url\(["']?\.\/([^"')]+)["']?\)/g)) {
  if (!asset.startsWith("fonts/")) await access(new URL(`../dist/assets/${asset}`, import.meta.url));
  else await access(new URL(`../dist/assets/${asset}`, import.meta.url));
}
assert.match(en, /patient names/i); assert.match(en, /prescriptions/i);
assert.match(bn, /রোগীর নাম/); assert.match(bn, /প্রেসক্রিপশন/);
assert.match(js, /data-menu-toggle/); assert.match(js, /Escape/);
assert.match(css, /:focus-visible/); assert.match(css, /prefers-reduced-motion/); assert.match(css, /data-open="true"/);
assert.doesNotMatch(js, /fetch\s*\(|XMLHttpRequest|localStorage|sessionStorage|FormData|window\.open/);
const capture = () => {
  const handlers = new Map();
  const toggle = { attributes: { "aria-expanded": "false" }, dataset: { openLabel: "Open navigation", closeLabel: "Close navigation" }, textContent: "Open navigation", focused: false,
    getAttribute(key) { return this.attributes[key]; }, setAttribute(key, value) { this.attributes[key] = value; },
    addEventListener(type, fn) { handlers.set(`toggle:${type}`, fn); }, focus() { this.focused = true; } };
  const navigation = { dataset: {}, addEventListener(type, fn) { handlers.set(`nav:${type}`, fn); } };
  const document = { querySelector(selector) { return selector.includes("menu-toggle") ? toggle : navigation; },
    addEventListener(type, fn) { handlers.set(`document:${type}`, fn); } };
  vm.runInNewContext(js, { document, String });
  return { handlers, toggle, navigation, document };
};
const menu = capture();
menu.handlers.get("toggle:click")();
assert.equal(menu.toggle.getAttribute("aria-expanded"), "true"); assert.equal(menu.navigation.dataset.open, "true");
assert.equal(menu.toggle.getAttribute("aria-label"), "Close navigation");
menu.handlers.get("nav:click")({ target: { closest: () => ({}) } });
assert.equal(menu.toggle.getAttribute("aria-expanded"), "false"); assert.equal(menu.navigation.dataset.open, "false");
assert.equal(menu.toggle.getAttribute("aria-label"), "Open navigation");
menu.toggle.focused = false; menu.handlers.get("document:keydown")({ key: "Escape" }); assert.equal(menu.toggle.focused, false);
menu.handlers.get("toggle:click")(); menu.handlers.get("document:keydown")({ key: "Escape" });
assert.equal(menu.toggle.focused, true); assert.equal(menu.navigation.dataset.open, "false");
const sourceEn = JSON.parse(await readFile(new URL("../content/en.json", import.meta.url), "utf8"));
const fakeAssets = { wordmarks: [["img/wordmark/test.webp", 320, 69]], marks: [["img/mark/test.webp", 128, 96]], copied: new Set(), faviconLinks: "" };
const linkedPage = await makePage({ root: fileURLToPath(new URL("../", import.meta.url)), locale: "en", route: "/", text: sourceEn, site: { name: "Zunahr", domain: "health.zunahr.com", whatsapp: "12345678" }, cssName, assets: fakeAssets });
assert.match(linkedPage, /href="https:\/\/wa\.me\/12345678\?text=Hello%2C%20I%20would%20like%20to%20discuss%20chamber%20operations%20with%20Zunahr\."/);
assert.match(linkedPage, /target="_blank" rel="noopener noreferrer"/);
assert.match(linkedPage, /og:image" content="https:\/\/health\.zunahr\.com\/assets\/img\/social\/og-1200x630\.jpg/);
assert.match(robots, /Allow: \/[\s\S]*Sitemap: https:\/\/health\.zunahr\.com\/sitemap\.xml/);
assert.match(sitemap, /<loc>https:\/\/health\.zunahr\.com\/bn\/<\/loc>/);
assert.equal(JSON.parse(manifest).name, "Zunahr");
await access(new URL("../dist/assets/img/social/og-1200x630.jpg", import.meta.url));
assert.match(headers, /X-Content-Type-Options: nosniff/);
assert.match(headers, /form-action 'none'/);
console.log("Static output verification: PASS (localized routes, metadata, navigation, privacy copy, no forms/tracking, local assets, sitemap, robots and manifest)");
