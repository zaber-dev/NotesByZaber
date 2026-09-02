#!/usr/bin/env node
/**
 * Regenerates the default social share image at public/images/og-default.png.
 * Run this after changing the site title or tagline in src/content/site.json
 * (run `npm run sync:content` first if that file hasn't been pulled locally).
 *
 * Usage: npm run generate:og
 */
import { mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

async function loadSiteConfig() {
  const source = await readFile(new URL("../src/content/site.json", import.meta.url), "utf-8");
  const { site } = JSON.parse(source);
  return { title: site?.title ?? "Zaber's Note", tagline: site?.tagline ?? "" };
}

function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function wrapText(text, maxChars) {
  const words = text.split(" ");
  const lines = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

async function main() {
  const { title, tagline } = await loadSiteConfig();
  const width = 1200;
  const height = 630;
  const taglineLines = wrapText(tagline, 42);

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff7ed"/>
          <stop offset="100%" stop-color="#ffedd4"/>
        </linearGradient>
        <linearGradient id="badge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fb7a1f"/>
          <stop offset="100%" stop-color="#375087"/>
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#bg)"/>
      <circle cx="1080" cy="80" r="220" fill="#fb7a1f" opacity="0.12"/>
      <circle cx="80" cy="560" r="180" fill="#375087" opacity="0.12"/>
      <rect x="80" y="80" width="88" height="88" rx="20" fill="url(#badge)"/>
      <text x="124" y="140" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="44" fill="#ffffff">Z</text>
      <text x="80" y="300" font-family="Georgia, serif" font-weight="600" font-size="72" fill="#0b1220">${escapeXml(title)}</text>
      ${taglineLines
        .map(
          (line, i) =>
            `<text x="80" y="${360 + i * 42}" font-family="Arial, sans-serif" font-size="30" fill="#5a5148">${escapeXml(line)}</text>`,
        )
        .join("\n")}
      <text x="80" y="${height - 60}" font-family="monospace" font-size="24" fill="#9c3812">notes.zaber.dev</text>
    </svg>
  `;

  const outDir = new URL("../public/images/", import.meta.url);
  await mkdir(outDir, { recursive: true });
  await sharp(Buffer.from(svg))
    .png()
    .toFile(fileURLToPath(new URL("og-default.png", outDir)));
  console.log("Generated public/images/og-default.png");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
