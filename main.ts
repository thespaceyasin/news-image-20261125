// Entrypoint for make.fun news-image-20261125 (Node 22 stdlib only, offline & deterministic).
// Validates the bundled 1024x1024 PNG asset and writes identical bytes to /output/entry.png.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const TARGET_DIM = 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// Precomputed IEEE 802.3 CRC-32 lookup table for full PNG chunk checksum verification
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[n] = c >>> 0;
}

function crc32(bytes: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function assertValidPng(buf: Buffer): void {
  if (buf.length === 0 || buf.length > MAX_BYTES) {
    throw new Error(`Invalid PNG byte size: ${buf.length} (limit ${MAX_BYTES})`);
  }
  if (buf.length < 33 || !buf.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error('Missing PNG magic header');
  }

  let offset = 8;
  let seenIhdr = false;
  let seenIdat = false;
  let seenIend = false;

  while (offset + 12 <= buf.length) {
    const length = buf.readUInt32BE(offset);
    const type = buf.subarray(offset + 4, offset + 8).toString('ascii');
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    const crcEnd = dataEnd + 4;

    if (crcEnd > buf.length) {
      throw new Error(`Truncated PNG chunk: ${type}`);
    }

    const expectedCrc = buf.readUInt32BE(dataEnd);
    const actualCrc = crc32(buf.subarray(offset + 4, dataEnd));
    if (actualCrc !== expectedCrc) {
      throw new Error(`CRC mismatch in PNG chunk ${type}: expected ${expectedCrc}, got ${actualCrc}`);
    }

    if (type === 'IHDR') {
      if (offset !== 8 || length !== 13) {
        throw new Error('IHDR must be first chunk with length 13');
      }
      seenIhdr = true;
      const width = buf.readUInt32BE(dataStart);
      const height = buf.readUInt32BE(dataStart + 4);
      if (width !== TARGET_DIM || height !== TARGET_DIM) {
        throw new Error(`Unexpected dimensions ${width}x${height}; expected ${TARGET_DIM}x${TARGET_DIM}`);
      }
    } else if (type === 'IDAT') {
      seenIdat = true;
    } else if (type === 'IEND') {
      if (length !== 0) {
        throw new Error('PNG IEND chunk must be empty');
      }
      seenIend = true;
      if (crcEnd !== buf.length) {
        throw new Error('Trailing bytes after PNG IEND chunk');
      }
      break;
    }

    offset = crcEnd;
  }

  if (!seenIhdr || !seenIdat || !seenIend) {
    throw new Error('Incomplete PNG structure (missing IHDR, IDAT, or IEND)');
  }
}

const rootDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(rootDir, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outPath = join(outDir, 'entry.png');

const imageBytes = readFileSync(sourcePath);
assertValidPng(imageBytes);

mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(outPath, imageBytes, { mode: 0o644 });
try {
  chmodSync(outDir, 0o755);
  chmodSync(outPath, 0o644);
} catch {
  // chmod is a no-op on some filesystems
}
