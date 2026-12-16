import { useEffect, useState, useRef } from 'react';
import { words as w } from '@/strings/site/workbench';
import { openPdf, type PDFDocumentProxy } from '@/lib/vendor/pdfjs';
import { png } from './helpers';
function canvas(width: number, height: number) {
  if (!(width > 0 && height > 0 && width * height <= 32000000)) throw Error(w.limit);
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  return c.getContext('2d', { willReadFrequently: true })!;
}
async function render(doc: PDFDocumentProxy, index: number, scale: number) {
  const page = await doc.getPage(index);
  const viewport = page.getViewport({ scale });
  const ctx = canvas(viewport.width, viewport.height);
  await page.render({ canvas: ctx.canvas, viewport }).promise;
  return ctx.canvas;
}
export async function pdfCanvas(file: File, index: number, svg: boolean, rect: number[]) {
  const doc = await openPdf(await file.arrayBuffer());
  try {
    const page = await render(doc, index, 2);
    if (svg)
      return new Blob(
        [
          '<svg xmlns="http://www.w3.org/2000/svg" width="' +
            page.width +
            '" height="' +
            page.height +
            '"><image width="100%" height="100%" href="' +
            page.toDataURL() +
            '"/></svg>',
        ],
        { type: 'image/svg+xml' },
      );
    const [x, y, width, height] = region(rect, page.width, page.height);
    const output = canvas(width, height);
    output.drawImage(page, -x, -y);
    return await png(output.canvas);
  } finally {
    await doc.loadingTask.destroy();
  }
}
export function Reader({
  file,
  query,
  slides,
  start = 1,
}: {
  file: File;
  query: string;
  slides: boolean;
  start?: number;
}) {
  const [index, set] = useState(start),
    [zoom, scale] = useState(1),
    [count, total] = useState(0),
    [error, fail] = useState('');
  const [results, hits] = useState<number[]>([]);
  const [doc, ready] = useState<PDFDocumentProxy>();
  const box = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const pointer = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let done = false;
    let pdf: PDFDocumentProxy | undefined;
    void file
      .arrayBuffer()
      .then((data) => openPdf(data))
      .then(async (d) => {
        if (done) return d.loadingTask.destroy();
        pdf = d;
        ready(d);
        total(d.numPages);
        if (query) {
          for (let n = 1; n <= d.numPages && !done; n++) {
            const text = (await (await d.getPage(n)).getTextContent()).items
              .map((x) => ('str' in x ? x.str : ''))
              .join(' ');
            if (text.toLowerCase().includes(query.toLowerCase())) hits((old) => [...old, n]);
          }
        }
      })
      .catch(() => fail(w.error));
    return () => {
      done = true;
      void pdf?.loadingTask.destroy();
    };
  }, [file, query]);
  useEffect(() => {
    let active = true;
    if (doc)
      void render(doc, index, zoom)
        .then((c) => {
          if (active) {
            c.style.maxWidth = slides ? '100%' : 'none';
            page.current?.replaceChildren(c);
          }
        })
        .catch(() => fail(w.error));
    return () => {
      active = false;
    };
  }, [doc, index, zoom, slides]);
  useEffect(() => {
    if (!slides) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') set((n) => Math.min(n + 1, count));
      if (e.key === 'ArrowLeft') set((n) => Math.max(1, n - 1));
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [count, slides]);
  return (
    <div ref={box} style={{ overflow: 'auto', background: 'var(--color-surface)' }}>
      <button disabled={index <= 1} onClick={() => set(index - 1)}>
        {w.prev}
      </button>{' '}
      {index} / {count}{' '}
      <button disabled={index >= count} onClick={() => set(index + 1)}>
        {w.next}
      </button>
      <button onClick={() => void box.current?.requestFullscreen()}>{w.full}</button>
      <input
        type="range"
        aria-label={w.zoom}
        min=".4"
        max="3"
        step=".2"
        value={zoom}
        onChange={(e) => scale(+e.target.value)}
      />
      {results.map((n) => (
        <button key={n} onClick={() => set(n)}>
          {n}
        </button>
      ))}
      {error}
      <div
        ref={page}
        onPointerMove={(e) => {
          if (slides && pointer.current) {
            pointer.current.style.left = e.clientX + 'px';
            pointer.current.style.top = e.clientY + 'px';
          }
        }}
      />
      {slides && (
        <span className="bg-red-500 pointer-events-none fixed size-3 rounded-full" ref={pointer} />
      )}
    </div>
  );
}
function region(values: number[], width: number, height: number): [number, number, number, number] {
  const [x = 0, y = 0, a = 0, b = 0] = values;
  if (x < 0 || y < 0 || a <= 0 || b <= 0 || x + a > 100 || y + b > 100) throw Error(w.error);
  return [
    Math.floor((width * x) / 100),
    Math.floor((height * y) / 100),
    Math.max(1, Math.floor((width * a) / 100)),
    Math.max(1, Math.floor((height * b) / 100)),
  ];
}
export async function photo(file: File, mode: string, v: string[]) {
  const im = await createImageBitmap(file);
  try {
    const [a = '', b = '', c = '', d = '', e = ''] = v;
    const pad = mode === 'sticker' ? Math.min(120, Math.max(1, Math.floor(+a))) : 0;
    const trim = mode === 'edit' ? Math.min(0.45, Math.max(0, +e / 100)) : 0;
    const factor = mode === 'up' ? +a : 1;
    const ctx = canvas(
      (im.width * (1 - 2 * trim) + pad * 3) * factor,
      (im.height * (1 - 2 * trim) + pad * 3) * factor,
    );
    const { width: W, height: H } = ctx.canvas;
    ctx.imageSmoothingQuality = 'high';
    if (mode === 'edit')
      ctx.filter =
        'brightness(' +
        a +
        '%) contrast(' +
        b +
        '%) ' +
        (c === 'Normal' ? '' : c.toLowerCase() + '(1)');
    ctx.drawImage(
      im,
      pad * 1.5 - im.width * trim,
      pad * 1.5 - im.height * trim,
      im.width * factor,
      im.height * factor,
    );
    ctx.filter = 'none';
    if (mode === 'edit' && d) {
      ctx.font = 'bold ' + Math.max(18, W / 18) + 'px sans-serif';
      ctx.fillStyle = 'white';
      ctx.shadowBlur = 6;
      ctx.shadowColor = 'black';
      ctx.fillText(d, W * 0.05, H * 0.9, W * 0.9);
    }
    if (mode === 'mask' || mode === 'heal') {
      const [x, y, r, s] = region(v.slice(0, 4).map(Number), W, H);
      if (mode === 'mask') {
        const blur = e === 'Blur';
        const small = canvas(Math.max(1, r / (blur ? 4 : 18)), Math.max(1, s / (blur ? 4 : 18)));
        small.drawImage(im, x, y, r, s, 0, 0, small.canvas.width, small.canvas.height);
        ctx.imageSmoothingEnabled = blur;
        ctx.drawImage(small.canvas, x, y, r, s);
      } else {
        if (!x || !y || x + r >= W || y + s >= H) throw Error(w.error);
        const block = ctx.getImageData(x - 1, y - 1, r + 2, s + 2);
        const q = block.data;
        const stride = (r + 2) * 4;
        for (let j = 1; j <= s; j++)
          for (let k = 1; k <= r; k++)
            for (let t = 0; t < 3; t++)
              q[j * stride + k * 4 + t] =
                (q[j * stride + t]! * (1 - k / (r + 1)) +
                  (q[j * stride + (r + 1) * 4 + t]! * k) / (r + 1) +
                  q[k * 4 + t]! * (1 - j / (s + 1)) +
                  (q[(s + 1) * stride + k * 4 + t]! * j) / (s + 1)) /
                2;
        ctx.putImageData(block, x - 1, y - 1);
      }
    }
    if (['color', 'sticker', 'up'].includes(mode)) {
      const frame = ctx.getImageData(0, 0, W, H);
      const pixels = frame.data;
      const seed = parseInt(a.slice(1), 16),
        level = Math.min(1, +b / 100);
      const orig = mode === 'up' ? pixels.slice() : pixels;
      for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i]!,
          g = pixels[i + 1]!,
          blue = pixels[i + 2]!;
        if (
          mode === 'color' &&
          Math.hypot(r - (seed >> 16), g - ((seed >> 8) & 255), blue - (seed & 255)) > +b
        )
          pixels[i] = pixels[i + 1] = pixels[i + 2] = 0.299 * r + 0.587 * g + 0.114 * blue;
        if (mode === 'sticker' && b === 'Remove white' && Math.min(r, g, blue) > 235)
          pixels[i + 3] = 0;
        if (
          mode === 'up' &&
          i >= W * 4 &&
          i < pixels.length - W * 4 &&
          i % (4 * W) > 0 &&
          i % (4 * W) < 4 * (W - 1)
        )
          for (let p = i; p < i + 3; p++)
            pixels[p] =
              orig[p]! +
              level *
                (4 * orig[p]! - orig[p - 4]! - orig[p + 4]! - orig[p - W * 4]! - orig[p + W * 4]!);
      }
      ctx.putImageData(frame, 0, 0);
      if (mode === 'sticker') {
        const base = canvas(W, H);
        base.drawImage(ctx.canvas, 0, 0);
        ctx.clearRect(0, 0, W, H);
        for (let k = 0; k < 48; k++)
          ctx.drawImage(
            base.canvas,
            pad * Math.sin((k * Math.PI) / 24),
            pad * Math.cos((k * Math.PI) / 24),
          );
        ctx.globalCompositeOperation = 'source-in';
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'source-over';
        ctx.shadowColor = '#1116';
        ctx.shadowBlur = pad * 0.6;
        ctx.drawImage(base.canvas, 0, 0);
      }
    }
    return await png(ctx.canvas);
  } finally {
    im.close();
  }
}

export async function audio(file: File, [kind, delay = '250', mix = '30']: string[]) {
  const input = await new OfflineAudioContext(2, 1, 44100).decodeAudioData(
    await file.arrayBuffer(),
  );
  const rate = input.sampleRate;
  if (input.duration > 900) throw Error(w.limit);
  const ctx = new OfflineAudioContext(2, input.length + rate * 3, rate);
  const source = ctx.createBufferSource();
  source.buffer = input;
  source.connect(ctx.destination);
  const gain = ctx.createGain();
  gain.gain.value = Math.max(0, Math.min(1, +mix / 100));
  gain.connect(ctx.destination);
  if (kind === 'Reverb') {
    const rv = ctx.createConvolver();
    const impulse = ctx.createBuffer(2, rate * 2, rate);
    for (let c = 0; c < 2; c++) {
      const data = impulse.getChannelData(c);
      for (let i = 0; i < data.length; i++)
        data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
    }
    rv.buffer = impulse;
    source.connect(rv).connect(gain);
  } else {
    const echo = ctx.createDelay(3);
    echo.delayTime.value = Math.min(3, Math.max(0.01, +delay / 1000));
    source.connect(echo).connect(gain);
    const back = ctx.createGain();
    back.gain.value = 0.35;
    echo.connect(back).connect(echo);
  }
  source.start();
  const out = await ctx.startRendering();
  const { encodeWav } = await import('@/engines/audio-buffer');
  return new Blob(
    [
      new Uint8Array(
        encodeWav([out.getChannelData(0), out.getChannelData(1)], rate, { bitDepth: '16' }),
      ),
    ],
    { type: 'audio/wav' },
  );
}
export async function video(files: File[], [a = '', b = '']: string[], vertical: boolean) {
  const file = files.find((f) => f.type.startsWith('video/'));
  const extra = files.find((f) => f.type.startsWith('audio/'));
  if (!file || (!vertical && !extra) || !MediaRecorder.isTypeSupported('video/webm'))
    throw Error(w.error);
  const context = new AudioContext();
  const video = document.createElement('video'),
    music = new Audio();
  const dest = context.createMediaStreamDestination();
  video.playsInline = true;
  const attach = (element: HTMLMediaElement, f: File, volume: number) => {
    element.src = URL.createObjectURL(f);
    const gain = context.createGain();
    gain.gain.value = Math.min(2, Math.max(0, volume));
    context.createMediaElementSource(element).connect(gain).connect(dest);
  };
  let frame = 0;
  let stream: MediaStream | undefined;
  try {
    await context.resume();
    attach(video, file, vertical ? 1 : +b / 100);
    if (extra) attach(music, extra, +a / 100);
    await new Promise<void>((ok, no) => {
      video.onloadeddata = () => ok();
      video.onerror = () => no(Error(w.error));
    });
    const x = video.videoWidth,
      y = video.videoHeight;
    const ctx = canvas(vertical ? 720 : x, vertical ? 1280 : y);
    const { width, height } = ctx.canvas;
    stream = ctx.canvas.captureStream(30);
    for (const t of dest.stream.getAudioTracks()) stream.addTrack(t);
    const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
    const chunks: Blob[] = [];
    recorder.ondataavailable = (e) => chunks.push(e.data);
    const done = new Promise<Blob>((ok, no) => {
      recorder.onstop = () => ok(new Blob(chunks, { type: 'video/webm' }));
      recorder.onerror = () => no(Error(w.error));
      video.onended = () => recorder.stop();
      video.onerror = () => no(Error(w.error));
    });
    function draw() {
      const k = Math.min(width / x, height / y);
      ctx.fillStyle = vertical ? b : '#000';
      ctx.fillRect(0, 0, width, height);
      if (a === 'Blur') {
        ctx.filter = 'blur(28px)';
        const z = Math.max(width / x, height / y);
        ctx.drawImage(video, (width - x * z) / 2, (height - y * z) / 2, x * z, y * z);
        ctx.filter = 'none';
      }
      ctx.drawImage(video, (width - x * k) / 2, (height - y * k) / 2, x * k, y * k);
      frame = requestAnimationFrame(draw);
    }
    draw();
    recorder.start();
    await Promise.all([video.play(), extra ? music.play() : undefined]);
    return await done;
  } finally {
    cancelAnimationFrame(frame);
    for (const el of [video, music]) {
      el.pause();
      if (el.src) URL.revokeObjectURL(el.src);
    }
    stream?.getTracks().forEach((t) => t.stop());
    await context.close();
  }
}
