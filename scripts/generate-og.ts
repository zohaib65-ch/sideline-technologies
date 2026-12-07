/**
 * Generates the social preview images (1200x630) for every page and language
 * into public/og/<page>-<locale>.png, using the page titles from data/ui.ts.
 *
 * Run after changing page titles:  npm run og
 */
import { mkdirSync } from "node:fs";
import sharp from "sharp";

import { pageSeo } from "../data/ui.ts";

const OUT = "public/og";
const COLORS = { bg: "#001e20", text: "#ffffff", accent: "#71b3b1", muted: "#b7d3cf" };

const escape = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Greedy word wrap so long titles fit the card. */
function wrap(text: string, maxChars: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    if ((line + " " + word).trim().length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = (line + " " + word).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
}

function svg(title: string, description: string, locale: string): string {
  const titleLines = wrap(title.replace(/\s*\|.*$/, "").toUpperCase(), 22).slice(0, 3);
  const allDesc = wrap(description, 60);
  const descLines = allDesc.slice(0, 2);
  if (allDesc.length > 2) descLines[1] = descLines[1].replace(/[\s,.;:]*$/, "…");
  const titleY = 250;
  const titleSize = 76;
  const font = "Helvetica Neue, Helvetica, Arial, sans-serif";

  const titleTspans = titleLines
    .map((l, i) => `<tspan x="80" y="${titleY + i * (titleSize + 6)}">${escape(l)}</tspan>`)
    .join("");
  const descY = titleY + titleLines.length * (titleSize + 6) + 20;
  const descTspans = descLines
    .map((l, i) => `<tspan x="80" y="${descY + i * 38}">${escape(l)}</tspan>`)
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${COLORS.bg}"/>
  <text x="80" y="120" font-family="${font}" font-size="30" letter-spacing="6" fill="${COLORS.accent}">SIDELINE</text>
  <text font-family="${font}" font-size="${titleSize}" font-weight="500" fill="${COLORS.text}">${titleTspans}</text>
  <text font-family="${font}" font-size="28" fill="${COLORS.muted}">${descTspans}</text>
  <text x="80" y="570" font-family="${font}" font-size="26" fill="${COLORS.text}">sidelineagency.nl${locale === "en" ? "/en" : ""}</text>
  <rect x="1040" y="540" width="80" height="6" fill="${COLORS.accent}"/>
</svg>`;
}

mkdirSync(OUT, { recursive: true });
for (const [locale, pages] of Object.entries(pageSeo)) {
  for (const [page, { title, description }] of Object.entries(pages)) {
    const file = `${OUT}/${page}-${locale}.png`;
    await sharp(Buffer.from(svg(title, description, locale)))
      .png({ compressionLevel: 9 })
      .toFile(file);
    console.log("wrote", file);
  }
}
