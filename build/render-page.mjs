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
  const page = {
    path: route,
    switchUrl: locale === "en" ? "/bn/" : "/",
    switchLang: locale === "en" ? "bn" : "en",
  };
  const assetUrl = (file) => `${locale === "bn" ? "../" : ""}assets/${file}`;
  const sourcesFor = (files) => files.map(([file, width]) => `${assetUrl(file)} ${width}w`).join(", ");
  const imageTag = (files, className, alt, sizes) => {
    const [file, width, height] = files[0];
    return `<img class="${className}" src="${assetUrl(file)}" srcset="${sourcesFor(files)}" sizes="${sizes}" width="${width}" height="${height}" alt="${escapeHtml(alt)}" decoding="async">`;
  };
  const headerLogo = imageTag(assets.wordmarks, "site-header__logo", text.header.logoAlt, "160px");
  const footerLogo = imageTag(assets.wordmarks, "site-footer__logo", text.footer.logoAlt, "140px");
  const markImage = imageTag(assets.marks, "hero__mark", text.hero.markAlt, "44px");
  const modalMark = imageTag(assets.marks, "contact-modal__mark", text.hero.markAlt, "40px");
  const fontFile = text.meta.fontPreload;
  const fontPreload = assets.copied.has(`assets/fonts/${fontFile}`)
    ? `<link rel="preload" href="${assetUrl(`fonts/${fontFile}`)}" as="font" type="font/woff2" crossorigin>`
    : "";
  const registrationLine = site.registrationNumber
    ? `<div><dt>${escapeHtml(text.contact.registrationLabel)}</dt><dd>${escapeHtml(site.registrationNumber)}</dd></div>`
    : "";
  const footerRegistration = site.registrationNumber
    ? `<p>${escapeHtml(text.contact.registrationLabel)}: ${escapeHtml(site.registrationNumber)}</p>`
    : "";
  const founders = site.founders.map(({ name }) => (
    `<article class="who-person"><h3>${escapeHtml(name)}</h3><p>${escapeHtml(text.who.rolePlaceholder)}</p></article>`
  )).join("\n");
  const context = {
    ...text,
    page,
    site,
    contact: { ...text.contact, registrationLine: raw("") },
    footer: { ...text.footer, registrationLine: raw(footerRegistration) },
    who: { ...text.who, founders: raw(founders) },
    brand: {
      header: raw(headerLogo),
      footer: raw(footerLogo),
      mark: raw(markImage),
      modalMark: raw(modalMark),
    },
    build: {
      cssPath: `${locale === "bn" ? "../" : ""}assets/`,
      cssName,
      jsPath: `${locale === "bn" ? "../" : ""}assets/app.js`,
    },
    head: {
      faviconLinks: raw(assets.faviconLinks),
      fontPreload: raw(fontPreload),
      logoPreload: raw(`<link rel="preload" as="image" href="${assetUrl(assets.wordmarks[0][0])}" imagesrcset="${sourcesFor(assets.wordmarks)}" imagesizes="160px">`),
    },
  };
  const partialNames = [
    "head.html", "header.html", "hero.html", "what.html", "how.html",
    "calculator.html", "privacy.html", "who.html", "contact.html",
    "modal.html", "footer.html",
  ];
  const rendered = await Promise.all(partialNames.map((file) => renderPartial(root, file, context)));
  const [head, header, hero, what, how, calculator, privacy, who, contact, modal, footer] = rendered;
  return `<!doctype html>\n<html lang="${locale}">\n${head}\n<body data-whatsapp="${escapeHtml(site.whatsapp)}">\n${header}\n<main>\n${hero}\n${what}\n${how}\n${calculator}\n${privacy}\n${who}\n${contact}\n</main>\n${modal}\n${footer}\n</body>\n</html>\n`;
}
