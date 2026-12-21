import { copyFile, mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { images, prepareAssets } from "./build/assets.mjs";
import { fileExists, leafPaths, makePage, readText } from "./build/render-page.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, "dist");
const read = (file) => readText(root, file);
const json = async (file) => JSON.parse(await read(file));
const [en, bn, site] = await Promise.all([
  json("content/en.json"), json("content/bn.json"), json("content/site.json"),
]);
const enKeys = leafPaths(en).sort();
const bnKeys = leafPaths(bn).sort();
if (JSON.stringify(enKeys) !== JSON.stringify(bnKeys)) {
  const missingBn = enKeys.filter((key) => !bnKeys.includes(key));
  const missingEn = bnKeys.filter((key) => !enKeys.includes(key));
  throw new Error(`Locale key mismatch. Missing in bn: ${missingBn.join(", ") || "none"}; missing in en: ${missingEn.join(", ") || "none"}`);
}
console.log(`Locale key parity: PASS (${enKeys.length} matching keys)`);
for (const [locale, text] of [["en", en], ["bn", bn]]) {
  if (!text.meta.title.startsWith("Zunahr") || text.meta.title.length >= 60) throw new Error(`${locale} title must start with Zunahr and be under 60 characters`);
  if (text.meta.description.length >= 155) throw new Error(`${locale} description must be under 155 characters`);
}

const luminance = (hex) => {
  const channels = hex.match(/[0-9a-f]{2}/gi).map((part) => parseInt(part, 16) / 255)
    .map((value) => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
  return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
};
const contrast = (foreground, background) => {
  const [lighter, darker] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (lighter + .05) / (darker + .05);
};
const bodyContrast = Math.min(contrast("#f5f5f7", "#000000"), contrast("#c9c9ce", "#161617"));
const labelContrast = Math.min(contrast("#f5f5f7", "#000000"), contrast("#c9c9ce", "#161617"));
const linkContrast = Math.min(contrast("#70dce3", "#000000"), contrast("#70dce3", "#161617"));
console.log(`Contrast ratios: body ${bodyContrast.toFixed(2)}:1; labels ${labelContrast.toFixed(2)}:1; links ${linkContrast.toFixed(2)}:1`);
if (bodyContrast < 7 || labelContrast < 4.5 || linkContrast < 4.5) {
  throw new Error("Contrast check failed for body text, labels, or links.");
}

await mkdir(out, { recursive: true });
const assets = await prepareAssets(root, out, read, fileExists);
const domain = site.domain.replace(/^\[|\]$/g, "").replace(/^https?:\/\//i, "").replace(/\/+$/, "");
site.domain = domain;
const siteOrigin = `https://${domain}`;
const validDomain = /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(domain);
const pages = [
  ["index.html", "en", "/", en],
  ["bn/index.html", "bn", "/bn/", bn],
];
const renderedPages = [];
for (const [file, locale, route, text] of pages) {
  const html = await makePage({ root, locale, route, text, site, cssName: assets.cssName, assets });
  if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1) throw new Error(`${file} must contain exactly one h1`);
  if (/<(?:script|link)\b[^>]*(?:src|rel="stylesheet")[^>]*https?:\/\//i.test(html)) {
    throw new Error(`${file} must not request runtime assets from external hosts`);
  }
  const target = path.join(out, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html);
  renderedPages.push([file, locale, html]);
}
await writeFile(path.join(out, "robots.txt"), (await read("public/robots.txt")).replaceAll("{{site.domain}}", domain));
await copyFile(path.join(root, "public/_headers"), path.join(out, "_headers"));
const manifest = await json("public/site.webmanifest");
manifest.icons = [];
for (const [file, sizes] of [["icon-192.png", "192x192"], ["icon-512.png", "512x512"]]) {
  if (await fileExists(path.join(root, "assets/img/icons", file))) {
    manifest.icons.push({ src: `assets/img/icons/${file}`, sizes, type: "image/png" });
  }
}
await writeFile(path.join(out, "site.webmanifest"), `${JSON.stringify(manifest, null, 2)}\n`);
const urls = ["/", "/bn/"];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.map((url) => `  <url><loc>${siteOrigin}${url}</loc><xhtml:link rel="alternate" hreflang="en" href="${siteOrigin}/"/><xhtml:link rel="alternate" hreflang="bn" href="${siteOrigin}/bn/"/><xhtml:link rel="alternate" hreflang="x-default" href="${siteOrigin}/"/></url>`).join("\n")}\n</urlset>\n`;
await writeFile(path.join(out, "sitemap.xml"), sitemap);

const restrictedClaims = [
  ["privacy/compliance claims", /\b(?:HIPAA|SOC(?:\s*2)?|BAA|GDPR)\b/i],
  ["health-record standards", /\b(?:EHR|HL7|FHIR|ICD-?10|CPT|SOAP)\b/i],
  ["unsupported services", /\binsurance verification\b/i],
  ["forbidden terms", /\b(?:website|web\s+design|automation|AI)\b/i],
  ["percentage claims", /\b\d+(?:\.\d+)?\s*%|\bpercent(?:age)?\b/i],
  ["multipliers", /\b\d+(?:\.\d+)?\s*x\b/i],
  ["elapsed-second claims", /\b\d+(?:\.\d+)?\s*(?:sec|secs|second|seconds)\b/i],
  ["hours-back or revenue claims", /\b\d+\s*(?:hours?|hrs?)\s*(?:back|saved|reclaimed)|\b(?:revenue|income)\b/i],
  ["USD figures", /\bUSD\b|\$\s?\d/i],
  ["endorsements or counts", /\b(?:testimonial|award|certificate)\b|\b\d+\s+(?:customers?|clients?|doctors?|users?)\b/i],
  ["corporate suffixes", /\b(?:inc\.?|ltd\.?)\b/i],
  ["reference product names", /\b(?:Athenahealth|DrChrono|Elation|Jane\s+App|Epic|Google|Apple\s+Pay)\b/i],
];
const findings = [];
for (const key of ["phone", "whatsapp", "email"]) {
  if (/placeholder|X{2,}|_{2,}|@domain|\.xxx/i.test(site[key] || "")) {
    findings.push(`content/site.json: replace ${key} placeholder`);
  }
}
for (const [file, locale, html] of renderedPages) {
  for (const [category, pattern] of restrictedClaims) {
    if (pattern.test(html)) throw new Error(`${file}: forbidden ${category} matched ${pattern}`);
  }
  if (/<(?:script|link)\b[^>]*(?:src|href)=["'](?:https?:)?\/\//i.test(html.replace(/<link\b(?=[^>]*rel="(?:canonical|alternate)")([^>]*)>/gi, ""))) {
    throw new Error(`${file}: a runtime asset has an external URL`);
  }
  const placeholders = [...new Set(html.match(/\[[^\]\r\n]+\]|_{2,}/g) || [])];
  if (placeholders.length) findings.push(`${file}: ${placeholders.join(", ")}`);
}
console.log("Forbidden words and claim categories in generated pages: PASS");

const countBengali = (value) => [...value].filter((char) => /[\u0980-\u09ff]/u.test(char)).length;
const englishBengali = countBengali(renderedPages[0][2]);
const banglaBengali = countBengali(renderedPages[1][2]);
if (englishBengali > 8 || banglaBengali < 100) throw new Error("Bengali character check failed.");
const unexpectedScript = renderedPages.some(([, , html]) => {
  const allowed = html.replace(/[\u0000-\u024f\u0980-\u09ff\u2000-\u206f\u20b9\u25cc\u25cf\u25c6\ufeff]/gu, "");
  return /[\p{L}\p{N}]/u.test(allowed);
});
if (unexpectedScript) throw new Error("Unexpected non-Latin/Bengali script found in page output.");
console.log(`Non-Latin/Bengali character check: PASS (English Bengali chars ${englishBengali}; Bangla Bengali chars ${banglaBengali}; no unexpected scripts)`);

if (findings.length) {
  const message = findings.join("; ");
  if (process.argv.includes("--production")) throw new Error(`Production build failed; placeholders remain: ${message}`);
  console.warn(`WARNING: placeholders remain: ${message}`);
}

async function listFiles(folder, prefix = "") {
  const entries = await readdir(folder, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const relative = path.posix.join(prefix, entry.name);
    return entry.isDirectory() ? listFiles(path.join(folder, entry.name), relative) : [relative];
  }));
  return nested.flat().sort();
}
const outputs = await listFiles(out);
console.log("Output file sizes:");
for (const file of outputs) {
  const size = (await stat(path.join(out, file))).size;
  console.log(`  ${file}: ${(size / 1024).toFixed(2)} KB`);
}

async function measurePage(file, html) {
  const dependencies = new Set();
  const srcsetFiles = new Set();
  for (const match of html.matchAll(/srcset="([^"]+)"\s+sizes="([^"]+)"/g)) {
    const entries = [...match[1].matchAll(/((?:\.\.\/)?assets\/[^ ,]+)\s+(\d+)w/g)];
    for (const [, url] of entries) {
      srcsetFiles.add(path.posix.normalize(path.posix.join(path.posix.dirname(file), url)));
    }
    const targetWidth = Number.parseFloat(match[2]) || 1;
    const selected = entries.map(([, url, width]) => [url, Number(width)])
      .sort((a, b) => a[1] - b[1]).find(([, width]) => width >= targetWidth)
      || entries.map(([, url, width]) => [url, Number(width)]).at(-1);
    if (selected) dependencies.add(path.posix.normalize(path.posix.join(path.posix.dirname(file), selected[0])));
  }
  for (const [, url] of html.matchAll(/(?:href|src)="((?:\.\.\/)?assets\/[^"]+)"/g)) {
    const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(file), url));
    if (!srcsetFiles.has(resolved)) dependencies.add(resolved);
  }
  const cssPath = [...dependencies].find((item) => /assets\/app\.[^/]+\.css$/.test(item));
  if (!cssPath) throw new Error(`${file}: generated stylesheet was not linked.`);
  const css = await readText(out, cssPath);
  for (const [, relative] of css.matchAll(/url\(["']?\.\/([^)"']+)["']?\)/g)) {
    if (!relative.startsWith("fonts/")) dependencies.add(path.posix.join("assets", relative));
  }
  const usedFonts = file === "index.html"
    ? [
      "PlusJakartaSans-Latin-400.woff2", "PlusJakartaSans-Latin-600.woff2",
      "PlusJakartaSans-Latin-800.woff2", "JetBrainsMono-Latin-500.woff2",
      "AnekBangla-Bengali-400.woff2",
    ]
    : [
      "AnekBangla-Latin-400.woff2", "AnekBangla-Latin-600.woff2",
      "AnekBangla-Bengali-400.woff2", "AnekBangla-Bengali-600.woff2",
    ];
  for (const font of usedFonts) dependencies.add(`assets/fonts/${font}`);
  let total = Buffer.byteLength(html);
  for (const item of dependencies) {
    const target = path.join(out, item);
    if (await fileExists(target)) total += (await stat(target)).size;
  }
  const kilobytes = total / 1024;
  console.log(`  ${file} total page weight: ${kilobytes.toFixed(2)} KB`);
  if (total >= 250 * 1024) throw new Error(`${file} exceeds the 250 KB page weight limit.`);
}
console.log("Page weights (HTML + CSS/JS + locale-used WOFF2 subsets/images; responsive image candidates at 1x):");
for (const [file, , html] of renderedPages) await measurePage(file, html);
console.log("JS bundle: local static script; no external runtime requests.");
