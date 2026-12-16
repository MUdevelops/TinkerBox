import { words as w } from '@/strings/site/workbench';
import { save } from '@/ui/LocalStudio';
import type { ReactNode } from 'react';
export async function csv(s: string) {
  const t = (await import('papaparse')).parse<string[]>(s, { skipEmptyLines: true });
  if (!t.data.length || t.errors.some((e) => e.type === 'Quotes')) throw Error(w.error);
  return t.data;
}
export function escapeText(x: string) {
  return x.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
export function png(canvas: HTMLCanvasElement) {
  return new Promise<Blob>((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(Error(w.error)))));
}
export async function grid(files: File[]) {
  if (files.length > 60) throw Error(w.limit);
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = Math.ceil(files.length / 3) * 360;
  const ctx = canvas.getContext('2d')!;
  for (const [i, f] of files.entries()) {
    const im = await createImageBitmap(f);
    const size = Math.min(im.width, im.height);
    ctx.drawImage(
      im,
      (im.width - size) / 2,
      (im.height - size) / 2,
      size,
      size,
      (i % 3) * 360,
      Math.floor(i / 3) * 360,
      358,
      358,
    );
    im.close();
  }
  return png(canvas);
}
export function graphic(body: string) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="340" viewBox="0 0 900 340">' +
    body +
    '</svg>';
  const file = new Blob([svg], { type: 'image/svg+xml' });
  return {
    file,
    view: (
      <button
        onClick={async () => {
          const img = new Image();
          img.src = URL.createObjectURL(file);
          try {
            await img.decode();
            const c = document.createElement('canvas');
            c.width = 900;
            c.height = 340;
            c.getContext('2d')!.drawImage(img, 0, 0);
            save(await png(c), 'design.png');
          } finally {
            URL.revokeObjectURL(img.src);
          }
        }}
      >
        {w.png}
      </button>
    ),
  };
}
export function chart(kind: string, rows: string[][]) {
  const data = rows.slice(1);
  if (!data.length || data.length > 1000) throw Error(w.error);
  let y = data.map((r) => Number(r[1])),
    labels = data.map((r) => r[0] ?? '');
  if (y.some((n) => !Number.isFinite(n))) throw Error(w.error);
  if (kind === 'Histogram') {
    const lo = Math.min(...y),
      step = (Math.max(...y) - lo || 1) / 10;
    const counts = Array<number>(10).fill(0);
    for (const n of y) counts[Math.min(9, Math.floor((n - lo) / step))]!++;
    y = counts;
    labels = y.map((_, i) => (lo + i * step).toFixed(1));
  }
  const width = 820 / y.length;
  const height = 240 / (Math.max(...y, 0) - Math.min(...y, 0) || 1);
  const zero = 265 + Math.min(0, ...y) * height;
  const sum = y.reduce((s, n) => s + n, 0);
  if (kind === 'Pie' && (sum <= 0 || y.some((n) => n < 0))) throw Error(w.error);
  const xs = labels.map(Number);
  if (kind === 'Scatter' && xs.some((x) => !Number.isFinite(x))) throw Error(w.error);
  let end = 0;
  const points = y.map(
    (n, i) =>
      [
        kind === 'Scatter'
          ? 40 + (810 * (xs[i]! - Math.min(...xs))) / (Math.max(...xs) - Math.min(...xs) || 1)
          : 40 + width * (i + 0.5),
        zero - n * height,
      ] as const,
  );
  return graphic(
    '<rect width="900" height="340" fill="white"/>' +
      (kind === 'Line'
        ? '<polyline fill="none" stroke="#263d8d" stroke-width="3" points="' +
          points.map((p) => p.join(',')).join(' ') +
          '"/>'
        : '') +
      points
        .map(([x, v], i) => {
          const n = y[i]!,
            color = 'hsl(' + i * 67 + ',65%,45%)';
          const start = end;
          end += (n / sum) * 100;
          return (
            '<g fill="' +
            color +
            '">' +
            (kind === 'Pie'
              ? '<circle cx="200" cy="165" r="80" fill="none" stroke="' +
                color +
                '" stroke-width="156" pathLength="100" stroke-dasharray="' +
                (n / sum) * 100 +
                ' 100" stroke-dashoffset="' +
                -start +
                '"/><text x="390" y="' +
                (25 + 18 * i) +
                '">' +
                escapeText(labels[i]!) +
                ' ' +
                n +
                '</text>'
              : (kind === 'Line' || kind === 'Scatter'
                  ? '<circle cx="' + x + '" cy="' + v + '" r="5"/>'
                  : '<rect x="' +
                    (x - width * 0.4) +
                    '" y="' +
                    Math.min(v, zero) +
                    '" width="' +
                    width * 0.8 +
                    '" height="' +
                    Math.abs(zero - v) +
                    '"/>') +
                '<text x="' +
                x +
                '" y="300" fill="#172238" text-anchor="middle">' +
                escapeText(labels[i]!) +
                '</text>') +
            '</g>'
          );
        })
        .join(''),
  );
}
export function Tree({ value, query }: { value: unknown; query: string }): ReactNode {
  if (!value || typeof value !== 'object') return <code>{JSON.stringify(value)}</code>;
  return (
    <ul>
      {Object.entries(value)
        .filter(
          ([key, item]) =>
            !query || (key + JSON.stringify(item)).toLowerCase().includes(query.toLowerCase()),
        )
        .map(([key, item]) => (
          <li key={key}>
            <details open={!!query}>
              <summary>{key}</summary>
              <Tree query={query} value={item} />
            </details>
          </li>
        ))}
    </ul>
  );
}
export function paper(title: string, rows: string[], center = false) {
  return {
    view: (
      <article className="paper" style={{ textAlign: center ? 'center' : 'left' }}>
        <h2>{title}</h2>
        {rows.map((r, i) => (
          <p key={i}>{r}</p>
        ))}
      </article>
    ),
  };
}
export function palette(seed: string, theme: boolean) {
  const mix = (v: number) =>
    '#' +
    [1, 3, 5]
      .map((i) =>
        Math.round(parseInt(seed.slice(i, i + 2), 16) * (1 - Math.abs(v)) + 255 * Math.max(v, 0))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('');
  const colors = theme
    ? Object.fromEntries(
        ['light', 'dark'].flatMap((mode, i) =>
          Object.entries({
            primary: 0,
            onPrimary: 1,
            primaryContainer: 0.8,
            onPrimaryContainer: -0.7,
            secondary: 0.2,
            tertiary: -0.2,
            surface: 0.96,
            onSurface: -0.9,
            outline: -0.4,
            background: 0.94,
          }).map(([name, v]) => [mode + '-' + name, mix(i ? 0.25 - v * 0.75 : v)]),
        ),
      )
    : Object.fromEntries(
        [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((k) => [
          k,
          mix((500 - k) / 500),
        ]),
      );
  return {
    text: JSON.stringify(colors, null, 2),
    view: (
      <div style={{ display: 'flex' }}>
        {Object.entries(colors).map(([name, value]) => (
          <span key={name} title={name} style={{ flex: 1, height: 76, background: value }} />
        ))}
      </div>
    ),
  };
}
export async function cryptNote(action: string, password: string, content: string) {
  if (password.length < 8 || !content) throw Error(w.error);
  const enc = new TextEncoder(),
    encrypt = action === 'Encrypt';
  const bytes = encrypt
    ? crypto.getRandomValues(new Uint8Array(28))
    : Uint8Array.from(atob(content.trim()), (c) => c.charCodeAt(0));
  const secret = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, [
    'deriveKey',
  ]);
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: bytes.slice(0, 16), iterations: 600000, hash: 'SHA-256' },
    secret,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
  const alg = { name: 'AES-GCM', iv: bytes.slice(16, 28) };
  if (!encrypt)
    return new TextDecoder().decode(await crypto.subtle.decrypt(alg, key, bytes.slice(28)));
  const body = new Uint8Array(await crypto.subtle.encrypt(alg, key, enc.encode(content)));
  const result = new Uint8Array(28 + body.length);
  result.set(bytes);
  result.set(body, 28);
  let binary = '';
  for (let i = 0; i < result.length; i += 8192)
    binary += String.fromCharCode(...result.subarray(i, i + 8192));
  return btoa(binary);
}
