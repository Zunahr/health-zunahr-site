import { copyFile, mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { images, prepareAssets } from "./build/assets.mjs";
import { fileExists, leafPaths, makePage, readText } from "./build/render-page.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, "dist");
const read = (file) => readText(root, file);
const json = async (file) => JSON.parse(await read(file));
const [en, bn, site] = await Promise.all([json("content/en.json"), json("content/bn.json"), json("content/site.json")]);
const keys = (value) => leafPaths(value).sort();
const enKeys = keys(en), bnKeys = keys(bn);
if (JSON.stringify(enKeys) !== JSON.stringify(bnKeys)) throw new Error(`Locale keys differ: EN-only ${enKeys.filter((key) => !bnKeys.includes(key))}; BN-only ${bnKeys.filter((key) => !enKeys.includes(key))}`);
for (const [locale, text] of [["en", en], ["bn", bn]]) {
  if (!text.meta.title.startsWith("Zunahr") || !text.meta.description || !text.contact.copy) throw new Error(`${locale}: required metadata/contact copy is missing`);
}
const domain = String(site.domain || "").replace(/^https?:\/\//i, "").replace(/\/$/, "");
if (!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(domain)) throw new Error("The configured canonical domain is invalid.");
site.domain = domain;
const luminance = (hex) => {
  const rgb = hex.match(/[0-9a-f]{2}/gi).map((part) => parseInt(part, 16) / 255)
    .map((part) => part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4);
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
};
const contrast = (a, b) => { const values = [luminance(a), luminance(b)].sort((x, y) => y - x); return (values[0] + 0.05) / (values[1] + 0.05); };
for (const [label, foreground, background] of [["body text", "#f5f5f7", "#000000"], ["muted text", "#c9c9ce", "#161617"], ["accent link", "#70dce3", "#161617"]]) {
  if (contrast(foreground, background) < 4.5) throw new Error(`${label} contrast is below WCAG AA text contrast.`);
}

await mkdir(out, { recursive: true });
const assets = await prepareAssets(root, out, read, fileExists);
const pages = [["index.html", "en", "/", en], ["bn/index.html", "bn", "/bn/", bn]];
const rendered = [];
for (const [file, locale, route, text] of pages) {
  const html = await makePage({ root, locale, route, text, site, cssName: assets.cssName, assets });
  if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1) throw new Error(`${file}: expected exactly one h1`);
  if (!html.includes("hreflang=\"en-BD\"") || !html.includes("hreflang=\"bn-BD\"")) throw new Error(`${file}: language alternates missing`);
  if (/<form\b|<input\b|<textarea\b|localStorage|sessionStorage|fetch\s*\(|XMLHttpRequest|gtag\s*\(|dataLayer|google-analytics/i.test(html)) throw new Error(`${file}: prohibited form, storage, network or tracking code found`);
  if (/<(?:script|link)\b[^>]*(?:src|href)=['"](?:https?:)?\/\//i.test(html.replace(/<link\b[^>]*rel="(?:canonical|alternate)"[^>]*>/gi, "").replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, ""))) throw new Error(`${file}: external runtime resource found`);
  if (/free trial|HIPAA|SOC\s*2|\b\d+(?:\.\d+)?\s*%/i.test(html)) throw new Error(`${file}: unsupported trial, compliance or percentage claim found`);
  if (!html.includes(text.privacy.title) || !html.includes(text.privacy.copy)) throw new Error(`${file}: explicit patient information warning is missing`);
  const target = path.join(out, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html);
  rendered.push([file, html]);
}

const origin = `https://${domain}`;
await writeFile(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n  <url><loc>${origin}/</loc><xhtml:link rel="alternate" hreflang="en-BD" href="${origin}/"/><xhtml:link rel="alternate" hreflang="bn-BD" href="${origin}/bn/"/></url>\n  <url><loc>${origin}/bn/</loc><xhtml:link rel="alternate" hreflang="en-BD" href="${origin}/"/><xhtml:link rel="alternate" hreflang="bn-BD" href="${origin}/bn/"/></url>\n</urlset>\n`;
await writeFile(path.join(out, "sitemap.xml"), sitemap);
await copyFile(path.join(root, "public/_headers"), path.join(out, "_headers"));
const manifest = await json("public/site.webmanifest");
manifest.start_url = "/"; manifest.name = "Zunahr"; manifest.short_name = "Zunahr";
manifest.background_color = "#000000"; manifest.theme_color = "#000000"; manifest.icons = [];
for (const [file, sizes] of [["icon-192.png", "192x192"], ["icon-512.png", "512x512"]]) if (assets.copied.has(`assets/img/icons/${file}`)) manifest.icons.push({ src: `assets/img/icons/${file}`, sizes, type: "image/png" });
await writeFile(path.join(out, "site.webmanifest"), `${JSON.stringify(manifest, null, 2)}\n`);

const countBn = (value) => [...value].filter((char) => /[\u0980-\u09ff]/u.test(char)).length;
if (countBn(rendered[0][1]) > 8 || countBn(rendered[1][1]) < 100) throw new Error("Unexpected locale script content or incomplete Bangla output.");
const localAssets = new Set((await (async function walk(dir, prefix = "") { const entries = await readdir(dir, { withFileTypes: true }); return (await Promise.all(entries.map((entry) => entry.isDirectory() ? walk(path.join(dir, entry.name), `${prefix}${entry.name}/`) : [`${prefix}${entry.name}`]))).flat(); })(out)));
for (const [file, html] of rendered) {
  for (const match of html.matchAll(/(?:href|src)="((?:\.\.\/)?assets\/[^"#?]+)"/g)) {
    const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(file), match[1]));
    if (!localAssets.has(resolved)) throw new Error(`${file}: missing local asset ${resolved}`);
  }
  const bytes = Buffer.byteLength(html) + Buffer.byteLength(assets.css) + (await stat(path.join(out, "assets/app.js"))).size;
  console.log(`${file}: ${bytes.toLocaleString()} bytes HTML + CSS + JS`);
}
console.log(`Locale key parity: PASS (${enKeys.length} keys)`);
console.log("Claims, patient warning, route metadata and local asset checks: PASS");
console.log(`Production static build complete at ${out}`);
if (!/^\d{8,15}$/.test(String(site.whatsapp || "").replace(/\D/g, ""))) console.warn("LAUNCH BLOCKER: verified business WhatsApp number is not configured; no direct contact link is emitted.");
console.warn("PRE-LAUNCH REVIEW: Bangla copy still requires native-speaker approval; company/offer/privacy facts require founder verification.");
