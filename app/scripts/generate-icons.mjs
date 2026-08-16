// One-off PWA icon generator. Draws a small flat "wallet/card" glyph on the
// Nocturne bg/accent colors directly into a raw RGBA buffer and hand-encodes
// it as PNG (no image deps, no external assets — fully deterministic).
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '..', 'public');
mkdirSync(outDir, { recursive: true });

const BG = [0x16, 0x18, 0x26, 255];
const ACCENT = [0x91, 0x84, 0xd9, 255];

function insideRoundedRect(px, py, x0, y0, x1, y1, r) {
  if (px < x0 || px > x1 || py < y0 || py > y1) return false;
  if (r <= 0) return true;
  const nx = px < x0 + r ? x0 + r : px > x1 - r ? x1 - r : px;
  const ny = py < y0 + r ? y0 + r : py > y1 - r ? y1 - r : py;
  const dx = px - nx, dy = py - ny;
  return dx * dx + dy * dy <= r * r;
}

function distToSeg(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  let t = len2 === 0 ? 0 : ((px - x1) * dx + (py - y1) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  const cx = x1 + t * dx, cy = y1 + t * dy;
  return Math.hypot(px - cx, py - cy);
}

/** Renders the wallet glyph in a 0..32 unit box, offset/scaled into the canvas. */
function glyphColor(ux, uy) {
  // card body: rounded-rect outline, 1.6 unit stroke
  const outer = insideRoundedRect(ux, uy, 8, 12, 24, 20, 2);
  const inner = insideRoundedRect(ux, uy, 8 + 1.2, 12 + 1.2, 24 - 1.2, 20 - 1.2, 1.1);
  if (outer && !inner) return ACCENT;
  // flap stroke
  if (distToSeg(ux, uy, 6, 12, 7.7, 8) <= 0.9) return ACCENT;
  if (distToSeg(ux, uy, 7.7, 8, 22, 10) <= 0.9) return ACCENT;
  // clasp dot
  if (Math.hypot(ux - 22, uy - 18) <= 1.8) return ACCENT;
  return null;
}

function drawIcon(size, { maskable = false } = {}) {
  const buf = Buffer.alloc(size * size * 4);
  const bgRadius = maskable ? 0 : size * 0.22;
  const scale = maskable ? size * 0.56 : size * 0.72;
  const offset = (size - scale) / 2;
  const unit = scale / 32;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      let color = insideRoundedRect(x + 0.5, y + 0.5, 0, 0, size, size, bgRadius) ? BG : [0, 0, 0, 0];
      const ux = (x + 0.5 - offset) / unit;
      const uy = (y + 0.5 - offset) / unit;
      if (ux >= 0 && ux <= 32 && uy >= 0 && uy <= 32) {
        const g = glyphColor(ux, uy);
        if (g) color = g;
      }
      buf[i] = color[0]; buf[i + 1] = color[1]; buf[i + 2] = color[2]; buf[i + 3] = color[3];
    }
  }
  return buf;
}

function crc32(buf) {
  let c;
  const table = crc32.table || (crc32.table = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })());
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) crc = table[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4); crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePNG(size, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

  const stride = size * 4;
  const raw = Buffer.alloc((stride + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (stride + 1)] = 0; // filter: none
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, y * stride + stride);
  }
  const idat = deflateSync(raw, { level: 9 });

  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
}

function save(name, size, opts) {
  const png = encodePNG(size, drawIcon(size, opts));
  writeFileSync(join(outDir, name), png);
  console.log(`wrote ${name} (${png.length} bytes)`);
}

save('icon-192.png', 192);
save('icon-512.png', 512);
save('icon-512-maskable.png', 512, { maskable: true });
save('apple-touch-icon.png', 180, { maskable: true });
