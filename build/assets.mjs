import { copyFile, mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

export const cssSources = [
  "tokens.css", "base.css",
  "components/button.css", "components/header.css", "components/hero.css",
  "components/steps.css", "components/calculator.css", "components/note.css",
  "components/team.css", "components/modal.css", "components/footer.css",
];
export const fonts = [
  ["PlusJakartaSans-Latin-400.woff2", "Plus Jakarta Sans", "400", "U+0000-00FF,U+2000-206F"],
  ["PlusJakartaSans-Latin-600.woff2", "Plus Jakarta Sans", "600", "U+0000-00FF,U+2000-206F"],
  ["PlusJakartaSans-Latin-800.woff2", "Plus Jakarta Sans", "800", "U+0000-00FF,U+2000-206F"],
  ["JetBrainsMono-Latin-500.woff2", "JetBrains Mono", "500", "U+0000-00FF,U+2000-206F"],
  ["AnekBangla-Latin-400.woff2", "Anek Bangla", "400", "U+0000-00FF,U+2000-206F"],
  ["AnekBangla-Bengali-400.woff2", "Anek Bangla", "400", "U+0980-09FF,U+200C-200D,U+25CC"],
  ["AnekBangla-Latin-600.woff2", "Anek Bangla", "600", "U+0000-00FF,U+2000-206F"],
  ["AnekBangla-Bengali-600.woff2", "Anek Bangla", "600", "U+0980-09FF,U+200C-200D,U+25CC"],
];
export const images = [
  ["img/wordmark/zunahr-wordmark-320.webp", 320, 69],
  ["img/wordmark/zunahr-wordmark-640.webp", 640, 138],
  ["img/wordmark/zunahr-wordmark-960.webp", 960, 208],
  ["img/mark/zunahr-mark-128.webp", 128, 96],
  ["img/mark/zunahr-mark-256.webp", 256, 193],
  ["img/mark/zunahr-mark-512.webp", 512, 385],
  ["img/film-grain.svg", 128, 128],
  ["img/icons/favicon-32.png", 32, 32],
  ["img/icons/apple-touch-icon-180.png", 180, 180],
  ["img/icons/icon-192.png", 192, 192],
  ["img/icons/icon-512.png", 512, 512],
];

const minifyCss = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ").replace(/\s*([{}:;,>+~])\s*/g, "$1")
  .replace(/;}/g, "}").trim();

export async function prepareAssets(root, out, read, exists) {
  const copied = new Set();
  for (const [file] of fonts) {
    const source = path.join(root, "assets/fonts", file);
    if (await exists(source)) {
      const target = path.join(out, "assets/fonts", file);
      await mkdir(path.dirname(target), { recursive: true });
      await copyFile(source, target);
      copied.add(`assets/fonts/${file}`);
    } else console.warn(`PENDING font: assets/fonts/${file}`);
  }
  for (const file of [
    "OFL-Plus-Jakarta-Sans.txt", "OFL-JetBrains-Mono.txt", "OFL-Anek-Bangla.txt",
  ]) {
    const source = path.join(root, "assets/fonts", file);
    if (await exists(source)) {
      const target = path.join(out, "assets/fonts", file);
      await mkdir(path.dirname(target), { recursive: true });
      await copyFile(source, target);
      copied.add(`assets/fonts/${file}`);
    }
  }
  for (const [file] of images) {
    const source = path.join(root, "assets", file);
    if (await exists(source)) {
      const target = path.join(out, "assets", file);
      await mkdir(path.dirname(target), { recursive: true });
      await copyFile(source, target);
      copied.add(`assets/${file}`);
    } else console.warn(`PENDING asset: assets/${file}`);
  }
  const fontRules = fonts.filter(([file]) => copied.has(`assets/fonts/${file}`))
    .map(([file, family, weight, range]) => `@font-face{font-family:"${family}";src:url("./fonts/${file}") format("woff2");font-style:normal;font-weight:${weight};font-display:swap;unicode-range:${range}}`)
    .join("\n");
  const css = minifyCss((await Promise.all(cssSources.map((file) => read(`src/css/${file}`))))
    .join("\n").replace("{{fonts.faceRules}}", fontRules));
  const hash = createHash("sha256").update(css).digest("hex").slice(0, 12);
  const cssName = `app.${hash}.css`;
  await mkdir(path.join(out, "assets"), { recursive: true });
  await writeFile(path.join(out, "assets", cssName), css);
  await copyFile(path.join(root, "src/js/app.js"), path.join(out, "assets/app.js"));
  const imageGroups = (prefix) => images
    .filter(([file]) => file.startsWith(prefix) && copied.has(`assets/${file}`));
  const icon = (file, sizes) => copied.has(`assets/${file}`)
    ? `<link rel="icon" type="image/png" sizes="${sizes}" href="assets/${file}">`
    : "";
  return {
    copied, css, cssName,
    wordmarks: imageGroups("img/wordmark/"),
    marks: imageGroups("img/mark/"),
    faviconLinks: [
      icon("img/icons/favicon-32.png", "32x32"),
      copied.has("assets/img/icons/apple-touch-icon-180.png")
        ? '<link rel="apple-touch-icon" sizes="180x180" href="assets/img/icons/apple-touch-icon-180.png">'
        : "",
    ].filter(Boolean).join("\n"),
  };
}
