// Entry for make.fun's news-image-20261203: a 1024x1024 front page of
// Thursday 3 December 2026, drawn by work/render.py and copied here.
//
// The grader runs this twice with no network and expects /output/entry.png to
// be byte-for-byte identical both times. The image is a shipped asset, so this
// program only has to read it, prove it meets the gate's limits, and write it.

import { mkdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const SRC = join(HERE, 'entry.png');
const DST = join(OUT_DIR, 'entry.png');
const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

type Size = { width: number; height: number; bitDepth: number; colorType: number };

/** Read a PNG's width and height from the IHDR chunk, or null if this is not a PNG. */
function pngSize(buf: Buffer): Size | null {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (buf.length < 33) return null;
  for (let i = 0; i < signature.length; i += 1) {
    if (buf[i] !== signature[i]) return null;
  }
  if (buf.toString('ascii', 12, 16) !== 'IHDR') return null;
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    bitDepth: buf[24],
    colorType: buf[25],
  };
}

function checkPicture(file: string): Size {
  const bytes = statSync(file).size;
  if (bytes > MAX_BYTES) {
    throw new Error(`entry.png is ${bytes} bytes, over the ${MAX_BYTES}-byte cap`);
  }
  const png = readFileSync(file);
  const size = pngSize(png);
  if (!size) {
    throw new Error('entry.png is not a PNG whose IHDR this program can read');
  }
  if (size.width < 1 || size.height < 1) {
    throw new Error(`entry.png has an empty pixel size (${size.width}x${size.height})`);
  }
  if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
    throw new Error(`entry.png is ${size.width}x${size.height}, over ${MAX_SIDE}x${MAX_SIDE}`);
  }
  if (size.bitDepth !== 8 || (size.colorType !== 2 && size.colorType !== 6)) {
    throw new Error(
      `entry.png is not 8-bit RGB or RGBA (bit depth ${size.bitDepth}, color type ${size.colorType})`,
    );
  }
  return size;
}

const size = checkPicture(SRC);
const picture = readFileSync(SRC);

// One directory, one file, one write: no timestamps and no temporary names, so
// a second run produces exactly the same bytes as the first.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(DST, picture);

console.log(
  `news-image-20261203: wrote ${DST} (${picture.byteLength} bytes, ${size.width}x${size.height})`,
);
