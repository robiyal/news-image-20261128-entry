import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const PNG_IEND = Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
const MAX_BYTES = 1048576;
const SIDE = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const dest = join(outDir, 'entry.png');

const buf = readFileSync(src);
if (buf.length > MAX_BYTES) {
  throw new Error(`entry.png melebihi 1 MiB: ${buf.length} byte`);
}
if (!buf.subarray(0, 8).equals(PNG_SIG)) {
  throw new Error('entry.png bukan berkas PNG');
}
const w = buf.readUInt32BE(16);
const h = buf.readUInt32BE(20);
if (w !== SIDE || h !== SIDE) {
  throw new Error(`entry.png harus berukuran 1024x1024, didapat ${w}x${h}`);
}
if (!buf.subarray(buf.length - 12).equals(PNG_IEND)) {
  throw new Error('entry.png kehilangan potongan akhirnya (IEND)');
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);
const done = statSync(dest);
if (done.size !== buf.length) {
  throw new Error(`ketidakcocokan ukuran salinan: ${done.size} vs ${buf.length}`);
}
console.log(`Disalin ${buf.length} byte ke ${dest}`);
