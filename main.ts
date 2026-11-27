// news-image-20261127 — "The World in One Page", Friday 27 November 2026.
//
// The entry is one image that sums up the day's world news: 45 stories from
// 16 sources, each labelled for how firmly it is confirmed (VERIFIED /
// REPORTED / DEVELOPING / CLAIM). The image itself was typeset from data.json
// as an HTML front page and rendered to entry.png with headless Chromium;
// this program's job is to check that dataset and hand the grader exactly
// that image, byte for byte.
//
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Node 22, standard library only. No network, no randomness, no timestamps:
// two runs write identical bytes.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const EXPECTED_ITEMS = 45;
const EXPECTED_SECTIONS = [
  'LEAD',
  'WORLD & CONFLICT',
  'POLITICS & POWER',
  'MARKETS & BUSINESS',
  'TECH & AI',
  'SCIENCE & SPACE',
  'SPORT',
  'SOCIETY & CULTURE',
];
const CREDIBILITY = new Set(['VERIFIED', 'REPORTED', 'DEVELOPING', 'CLAIM']);

type NewsItem = {
  id: number;
  section: string;
  headline: string;
  source: string;
  credibility: string;
  kicker?: string;
  summary?: string;
};

function fail(message: string): never {
  throw new Error(`news-image-20261127: ${message}`);
}

// --- 1. The dataset behind the front page must be exactly what the image shows.
const data = JSON.parse(readFileSync(join(repoDir, 'data.json'), 'utf8')) as {
  date: string;
  items: NewsItem[];
  sources: string[];
};

if (data.date !== 'Friday 27 November 2026') {
  fail(`wrong date in data.json: ${JSON.stringify(data.date)}`);
}
if (data.items.length !== EXPECTED_ITEMS) {
  fail(`expected ${EXPECTED_ITEMS} stories, found ${data.items.length}`);
}

const seenSections = new Set<string>();
const seenIds = new Set<number>();
for (const item of data.items) {
  if (!EXPECTED_SECTIONS.includes(item.section)) fail(`unknown section: ${item.section}`);
  if (!CREDIBILITY.has(item.credibility)) fail(`unknown credibility label: ${item.credibility}`);
  if (typeof item.headline !== 'string' || item.headline.trim().length === 0) {
    fail(`item ${item.id} has no headline`);
  }
  if (typeof item.source !== 'string' || !data.sources.includes(item.source)) {
    fail(`item ${item.id} names a source outside the sources list: ${item.source}`);
  }
  if (seenIds.has(item.id)) fail(`duplicate item id: ${item.id}`);
  seenIds.add(item.id);
  seenSections.add(item.section);
  if (item.section === 'LEAD') {
    // A lead story is the face of the page: it needs its kicker and summary.
    if (typeof item.kicker !== 'string' || item.kicker.trim().length === 0) {
      fail(`lead item ${item.id} has no kicker`);
    }
    if (typeof item.summary !== 'string' || item.summary.trim().length === 0) {
      fail(`lead item ${item.id} has no summary`);
    }
  }
}
for (const section of EXPECTED_SECTIONS) {
  if (!seenSections.has(section)) fail(`missing section: ${section}`);
}
if (data.sources.length < 10) fail(`too few sources: ${data.sources.length}`);

// --- 2. The image must be a whole 1024x1024 PNG: check its signature and
// its IHDR dimensions before copying.
const src = join(repoDir, 'entry.png');
const png = readFileSync(src);
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (png.length < 33 || !png.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail('entry.png is not a PNG file');
}
const ihdrLength = png.readUInt32BE(8);
const ihdrType = png.subarray(12, 16).toString('ascii');
if (ihdrLength !== 13 || ihdrType !== 'IHDR') {
  fail(`entry.png has no IHDR chunk (length ${ihdrLength}, type ${ihdrType})`);
}
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  fail(`entry.png must be 1024x1024, found ${width}x${height}`);
}

// --- 3. Copy the rendered front page to the output directory.
mkdirSync(outDir, { recursive: true });
const dst = join(outDir, 'entry.png');
copyFileSync(src, dst);

// The copy must be exact: fail loudly rather than hand the grader a short file.
const { size: inSize } = statSync(src);
const { size: outSize } = statSync(dst);
if (inSize !== outSize) fail(`entry.png copy mismatch: ${outSize} of ${inSize} bytes`);
if (inSize > 1024 * 1024) fail(`entry.png over the 1 MiB gate: ${inSize} bytes`);

const bySection = new Map<string, number>();
for (const item of data.items) {
  bySection.set(item.section, (bySection.get(item.section) ?? 0) + 1);
}
console.log(
  `news-image-20261127: ${data.items.length} stories, ${data.sources.length} sources, ` +
    `${[...bySection.entries()].map(([s, n]) => `${s} ${n}`).join(' · ')} — ` +
    `copied entry.png (${inSize} bytes) to ${dst}`,
);
