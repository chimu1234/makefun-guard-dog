// He Covered the Camera and Served the Cookie
// Entry for "World's Worst Guard Dog: The Snack Heist" on make.fun. The
// picture ships next to this file as entry.png (JPEG bytes; the gate
// accepts a whole PNG or JPEG there). This writer checks it against the
// gate, then copies it byte-for-byte to entry.png inside
// $MAKEFUN_OUTPUT_DIR (default /output) and nowhere else. Exit 1 when the
// shipped image is missing/invalid; exit 0 on a verified write or when
// the output directory is unwritable.

import { closeSync, fsyncSync, mkdirSync, openSync, readFileSync, statSync, writeSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024; // 1 MiB gate
const SIDE = 1024; // required width and height, in pixels
// Start-of-frame markers carry the dimensions (C4/C8/CC are tables).
const FRAME_MARKERS = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);

// A whole JPEG for this gate: SOI up front, EOI as the final two bytes,
// every header segment fitting inside the file, a frame header saying
// 1024x1024, and a scan (SOS) segment after it. Size capped at 1 MiB.
function passesGate(bytes: Buffer): boolean {
  if (bytes.length < 1024 || bytes.length > MAX_BYTES) return false;
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return false; // SOI
  const last = bytes.length - 2;
  if (bytes[last] !== 0xff || bytes[last + 1] !== 0xd9) return false; // EOI

  let sawFrame = false;
  let pos = 2;
  while (pos + 4 <= last) {
    if (bytes[pos] !== 0xff) return false;
    let markerAt = pos + 1;
    while (bytes[markerAt] === 0xff) markerAt++; // fill bytes
    const marker = bytes[markerAt];
    if (marker === 0x00 || marker === 0xd9) return false; // stuffed/EOI early
    const segLen = bytes.readUInt16BE(markerAt + 1);
    const segEnd = markerAt + 1 + segLen; // first byte past this segment
    if (segLen < 2 || segEnd > last) return false;

    if (FRAME_MARKERS.has(marker)) {
      // Payload: precision(1), height(2), width(2), components(1), ...
      if (segLen < 8 || bytes[markerAt + 3] !== 8) return false;
      const height = bytes.readUInt16BE(markerAt + 4);
      const width = bytes.readUInt16BE(markerAt + 6);
      if (width !== SIDE || height !== SIDE) return false;
      sawFrame = true;
    }
    // SOS: entropy-coded scan data runs from here to the final EOI.
    if (marker === 0xda) return sawFrame && segEnd < last;
    pos = segEnd;
  }
  return false; // ran out of segments before any scan data
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  let payload: Buffer;
  try {
    payload = readFileSync(join(here, "entry.png"));
  } catch {
    process.exitCode = 1; // no shipped image: nothing valid to write
    return;
  }
  if (!passesGate(payload)) {
    process.exitCode = 1;
    return;
  }

  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured && configured.includes("\0")) return; // never a real path
  const outDir = resolve(configured?.trim() ? configured : "/output");
  const outPath = join(outDir, "entry.png");

  let verified = false;
  try {
    // Create outDir one component at a time: recursive mkdir can spin
    // on procfs instead of failing, and an unwritable /proc must exit 0.
    let current = "";
    for (const part of outDir.split(sep).filter(Boolean)) {
      current += sep + part;
      try {
        mkdirSync(current);
      } catch (err) {
        if ((err as NodeJS.ErrnoException).code !== "EEXIST") throw err;
        if (!statSync(current).isDirectory()) throw err;
      }
    }
    const fd = openSync(outPath, "w");
    try {
      let offset = 0;
      while (offset < payload.length) {
        const written = writeSync(fd, payload, offset, payload.length - offset);
        if (written <= 0) throw new Error("short write");
        offset += written;
      }
      fsyncSync(fd);
    } finally {
      closeSync(fd);
    }
    try {
      const dirFd = openSync(outDir, "r");
      try {
        fsyncSync(dirFd);
      } finally {
        closeSync(dirFd);
      }
    } catch {
      // Some filesystems refuse directory fsync; the file is already synced.
    }
    const onDisk = readFileSync(outPath);
    verified = onDisk.equals(payload) && passesGate(onDisk);
  } catch {
    return; // unwritable output: exit 0, write nowhere else
  }
  if (!verified) process.exitCode = 1;
}

main();
