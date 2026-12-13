// A minimal ZIP writer (no compression: photographs are already compressed).
import { crc32 } from "node:zlib";

export function zip(files: { name: string; data: Buffer }[]): Buffer {
  const body: Buffer[] = [], index: Buffer[] = [];
  let offset = 0;
  for (const { name, data } of files) {
    const label = Buffer.from(name), crc = crc32(data);
    // version, UTF-8 flag, method, time, date (1 Jan 2026), crc, sizes, name length
    const shared = Buffer.alloc(26);
    shared.writeUInt16LE(20, 0); shared.writeUInt16LE(0x800, 2); shared.writeUInt16LE((46 << 9) | (1 << 5) | 1, 8);
    shared.writeUInt32LE(crc, 10); shared.writeUInt32LE(data.length, 14); shared.writeUInt32LE(data.length, 18); shared.writeUInt16LE(label.length, 22);
    const local = Buffer.alloc(4); local.writeUInt32LE(0x04034b50);
    body.push(local, shared, label, data);
    const head = Buffer.alloc(6); head.writeUInt32LE(0x02014b50); head.writeUInt16LE(20, 4);
    const tail = Buffer.alloc(14); tail.writeUInt32LE(offset, 10);
    index.push(head, shared, tail, label);
    offset += 30 + label.length + data.length;
  }
  const directory = Buffer.concat(index), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(directory.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...body, directory, end]);
}
