import { words as w } from '@/strings/site/workbench';
export async function database(file: File, query: string) {
  if (file.size > 64 * 1024 * 1024) throw Error(w.limit);
  const buffer = await file.arrayBuffer();
  const worker = new Worker('/database-worker.js');
  return new Promise<string>((ok, no) => {
    const timer = setTimeout(() => {
      worker.terminate();
      no(Error(w.limit));
    }, 15000);
    worker.onmessage = ({ data }) => {
      clearTimeout(timer);
      worker.terminate();
      if (data.error) no(Error(data.error));
      else ok(JSON.stringify(data, null, 2));
    };
    worker.onerror = () => {
      clearTimeout(timer);
      worker.terminate();
      no(Error(w.error));
    };
    worker.postMessage({ query, buffer }, [buffer]);
  });
}
export async function archive(file: File, query: string, book: boolean) {
  if (file.size > 64 * 1024 * 1024) throw Error(w.limit);
  const z = await import('fflate');
  const input = new Uint8Array(await file.arrayBuffer());
  const match = (s: string) => s.toLowerCase().includes(query.toLowerCase());
  if (book) {
    let total = 0;
    const entries = z.unzipSync(input, {
      filter: (e) => {
        if (!/\.x?html?$/i.test(e.name)) return false;
        total += e.originalSize;
        if (total > 16777216) throw Error(w.limit);
        return true;
      },
    });
    return Object.entries(entries)
      .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
      .map(([name, data]) => {
        const xml = new DOMParser().parseFromString(z.strFromU8(data), 'application/xhtml+xml');
        const text = xml.querySelector('body')?.textContent?.trim() ?? '';
        return text && match(text) ? name + '\n' + text : '';
      })
      .filter(Boolean)
      .join('\n\n');
  }
  let bytes: Uint8Array = input;
  if (input[0] === 31 && input[1] === 139) {
    const reader = file.stream().pipeThrough(new DecompressionStream('gzip')).getReader();
    const parts: BlobPart[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 134217728) {
        await reader.cancel();
        throw Error(w.limit);
      }
      parts.push(new Uint8Array(value));
    }
    bytes = new Uint8Array(await new Blob(parts).arrayBuffer());
  }
  const result: Record<string, Uint8Array> = Object.create(null);
  for (let i = 0; i + 512 <= bytes.length;) {
    const str = (off: number, len: number) =>
      z
        .strFromU8(bytes.subarray(i + off, i + off + len))
        .split('\\0')[0]!
        .trim();
    const name = str(0, 100);
    if (!name) break;
    const n = parseInt(str(124, 12), 8);
    if (!Number.isSafeInteger(n) || n < 0 || i + 512 + n > bytes.length) throw Error(w.error);
    if (
      (bytes[i + 156] === 48 || !bytes[i + 156]) &&
      match(name) &&
      !/(^|\/)\.\.(\/|$)|^\/|:|\\/.test(name) &&
      !name.split('/').some((x) => ['__proto__', 'constructor', 'prototype'].includes(x))
    )
      result[name] = bytes.slice(i + 512, i + 512 + n);
    i += 512 + Math.ceil(n / 512) * 512;
  }
  if (!Object.keys(result).length) throw Error(w.no);
  return {
    view: null,
    text: Object.keys(result).join('\n'),
    file: new Blob([new Uint8Array(z.zipSync(result, { level: 0 }))], { type: 'application/zip' }),
  };
}
export async function font(file: File, sample: string) {
  if (file.size > 16777216) throw Error(w.limit);
  const buffer = await file.arrayBuffer();
  const src = new DataView(buffer);
  const unpack = src.getUint32(0) === 0x774f4646;
  const type = src.getUint32(unpack ? 4 : 0);
  const count = src.getUint16(unpack ? 12 : 4);
  if (![65536, 0x4f54544f].includes(type) || !count || count > 512) throw Error(w.error);
  const { unzlibSync } = await import('fflate');
  const records = [];
  let offset = unpack ? 12 + 16 * count : 44 + 20 * count;
  for (let i = 0; i < count; i++) {
    const pos = unpack ? 44 + 20 * i : 12 + 16 * i;
    const size = src.getUint32(pos + 12);
    const from = src.getUint32(pos + (unpack ? 4 : 8));
    const length = unpack ? src.getUint32(pos + 8) : size;
    if (offset + size > 33554432 || from + length > file.size || length > size)
      throw Error(w.limit);
    const data = new Uint8Array(buffer, from, length);
    records.push({
      tag: src.getUint32(pos),
      checksum: src.getUint32(pos + (unpack ? 16 : 4)),
      offset,
      size,
      bytes: length === size ? data : unzlibSync(data, { out: new Uint8Array(size) }),
    });
    offset += (size + 3) & ~3;
  }
  const result = new Uint8Array(offset);
  const out = new DataView(result.buffer);
  out.setUint32(0, unpack ? type : 0x774f4646);
  if (unpack) {
    const power = Math.floor(Math.log2(count));
    out.setUint16(4, count);
    out.setUint16(6, 16 * 2 ** power);
    out.setUint16(8, power);
    out.setUint16(10, 16 * (count - 2 ** power));
  } else {
    out.setUint32(4, type);
    out.setUint32(8, offset);
    out.setUint16(12, count);
    out.setUint32(16, offset - 32 - 4 * count);
    out.setUint16(20, 1);
  }
  records.forEach((r, i) => {
    const base = unpack ? 12 + 16 * i : 44 + 20 * i;
    const values = unpack
      ? [r.tag, r.checksum, r.offset, r.size]
      : [r.tag, r.offset, r.size, r.size, r.checksum];
    values.forEach((v, j) => out.setUint32(base + 4 * j, v));
    result.set(r.bytes, r.offset);
  });
  if (unpack) {
    const head = records.find((r) => r.tag === 0x68656164);
    if (head) {
      out.setUint32(head.offset + 8, 0);
      let sum = 0;
      for (let i = 0; i < offset; i += 4) sum = (sum + out.getUint32(i)) >>> 0;
      out.setUint32(head.offset + 8, 0xb1b0afba - sum);
    }
  }
  const family = 'preview' + Date.now();
  const face = new FontFace(family, buffer);
  document.fonts.add(await face.load());
  const ext = unpack ? (type === 65536 ? 'ttf' : 'otf') : 'woff';
  return {
    view: <p style={{ fontFamily: family, fontSize: 36 }}>{sample}</p>,
    file: new File([result], 'converted.' + ext, { type: 'font/' + ext }),
  };
}
