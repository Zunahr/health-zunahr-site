import { access, readFile } from "node:fs/promises";
import path from "node:path";

export const readText = (root, file) => readFile(path.join(root, file), "utf8");
export async function fileExists(file) {
  try { await access(file); return true; }
  catch (error) { if (error.code === "ENOENT") return false; throw error; }
}
export const raw = (value) => ({ raw: String(value) });
export const leafPaths = (value, prefix = "") => Object.entries(value).flatMap(([key, child]) => {
  const name = prefix ? `${prefix}.${key}` : key;
  return child && typeof child === "object" && !Array.isArray(child)
    ? leafPaths(child, name) : [name];
});
export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]));
const get = (object, key) => key.split(".").reduce((value, part) => value?.[part], object);

export async function renderPartial(root, file, context) {
  const source = await readText(root, `src/partials/${file}`);
  return source.replace(/{{\s*([^{}]+?)\s*}}/g, (match, key) => {
    const value = get(context, key);
    if (value === undefined || value === null) throw new Error(`${file}: unresolved template key {{${key}}}`);
    return value && typeof value === "object" && "raw" in value ? value.raw : escapeHtml(value);
  });
}

export async function makePage({ root, locale, route, text, site, cssName, assets }) {
  const base = locale === "bn" ? "../" : "";
  const page = {
    path: route,
    homeUrl: locale === "bn" ? "/bn/" : "/",
    switchUrl: locale === "en" ? "/bn/" : "/",
    switchLang: locale === "en" ? "bn" : "en",
    enCurrent: raw(locale === "en" ? 'aria-current="page"' : ""),
    bnCurrent: raw(locale === "bn" ? 'aria-current="page"' : ""),
  };
  const assetUrl = (file) => `${base}assets/${file}`;
  const sourcesFor = (files) => files.map(([file, width]) => `${assetUrl(file)} ${width}w`).join(", ");
  const imageTag = (files, className, alt, sizes) => {
    const [file, width, height] = files[0];
    return `<img class="${className}" src="${assetUrl(file)}" srcset="${sourcesFor(files)}" sizes="${sizes}" width="${width}" height="${height}" alt="${escapeHtml(alt)}" decoding="async">`;
  };
  const whatsappNumber = String(site.whatsapp || "").replace(/\D/g, "");
  const whatsappAction = /^\d{8,15}$/.test(whatsappNumber)
    ? `<a class="button button--primary" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text.contact.whatsappMessage)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text.contact.whatsappCta)}</a>`
    : `<button class="button button-primary button-disabled" type="button" disabled aria-disabled="true">${escapeHtml(text.contact.whatsappCta)}</button>`;
  const context = {
    ...text,
    page,
    site,
    brand: {
      header: raw(imageTag(assets.wordmarks, "site-header__logo", text.header.logoAlt, "160px")),
      footer: raw(imageTag(assets.wordmarks, "site-footer__logo", text.footer.logoAlt, "140px")),
      mark: raw(imageTag(assets.marks, "hero__mark", text.hero.markAlt, "74px")),
      navMark: raw(imageTag(assets.marks, "chrome-z-mark", text.footer.logoAlt, "38px")),
      contactMark: raw(imageTag(assets.marks, "chrome-z-mark contact-mark", text.footer.logoAlt, "80px")),
      footerMark: raw(imageTag(assets.marks, "chrome-z-mark", text.footer.logoAlt, "34px")),
    },
    contact: { ...text.contact, action: raw(whatsappAction) },
    build: {
      cssPath: `${base}assets/`, cssName,
      jsPath: `${base}assets/app.js`,
      markPath: `${base}${assets.marks[0]?.[0] ? `assets/${assets.marks[0][0]}` : "assets/img/mark/zunahr-mark-128.webp"}`,
      manifestPath: `${base}site.webmanifest`,
    },
    head: {
      faviconLinks: raw(assets.faviconLinks.replaceAll('href="assets/', `href="${base}assets/`)),
      fontPreload: raw(assets.copied.has(`assets/fonts/${text.meta.fontPreload}`)
        ? `<link rel="preload" href="${assetUrl(`fonts/${text.meta.fontPreload}`)}" as="font" type="font/woff2" crossorigin>` : ""),
      logoPreload: raw(`<link rel="preload" as="image" href="${assetUrl(assets.wordmarks[0][0])}" imagesrcset="${sourcesFor(assets.wordmarks)}" imagesizes="160px">`),
      socialImage: `https://${site.domain}/assets/img/social/og-1200x630.jpg`,
      lang: locale === "bn" ? "bn-BD" : "en-BD",
      structuredData: raw(`<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: `https://${site.domain}/`, logo: `https://${site.domain}/assets/img/wordmark/zunahr-wordmark-960.webp` })}</script>`),
    },
  };
  const names = ["head.html", "background.html", "header.html", "hero.html", "what.html", "how.html", "who.html", "contact.html", "footer.html"];
  const parts = await Promise.all(names.map((file) => renderPartial(root, file, context)));
  const [head, background, header, hero, what, how, who, contact, footer] = parts;
  return `<!doctype html>\n<html lang="${context.head.lang}">\n${head}\n<body>\n${background}\n${header}\n<main id="main-content">\n${hero}\n${what}\n${how}\n${who}\n</main>\n${contact}\n${footer}\n</body>\n</html>\n`;
}
