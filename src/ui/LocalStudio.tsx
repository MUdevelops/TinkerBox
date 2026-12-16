'use client';
import { useState, useEffect, type ReactNode } from 'react';
import { words as w } from '@/strings/site/workbench';
export type Field = [string, string, string?];
export type Output = string | Blob | { view: ReactNode; text?: string; file?: Blob };
export type Job = (values: string[], files: File[]) => Output | Promise<Output>;
export function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
export function LocalStudio({
  fields,
  accept,
  job,
  name,
  multiple = false,
}: {
  fields: Field[];
  accept?: string;
  job: Job;
  name: string;
  multiple?: boolean;
}) {
  const [v, set] = useState(() => fields.map((f) => f[1]));
  const [files, pick] = useState<File[]>([]);
  const [result, show] = useState<Output>('');
  const [busy, wait] = useState(false);
  const [err, error] = useState('');
  const data =
    result instanceof Blob ? result : typeof result === 'object' ? result.file : undefined;
  const [url, link] = useState('');
  useEffect(() => {
    if (!data) {
      return;
    }
    const u = URL.createObjectURL(data);
    queueMicrotask(() => link(u));
    return () => URL.revokeObjectURL(u);
  }, [data]);
  async function run() {
    wait(true);
    error('');
    show('');
    try {
      show((await job(v, files)) || w.no);
    } catch (e) {
      error(e instanceof Error && e.message ? e.message : w.error);
    } finally {
      wait(false);
    }
  }
  const text = typeof result === 'string' ? result : result instanceof Blob ? '' : result.text;
  return (
    <div className="studio">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void run();
        }}
      >
        {accept && (
          <label>
            {w.file}
            <input
              required
              type="file"
              accept={accept}
              multiple={multiple}
              onChange={(e) => {
                show('');
                pick(Array.from(e.target.files ?? []));
              }}
            />
          </label>
        )}
        {fields.map(([label, , kind], i) => {
          const props = {
            value: v[i] ?? '',
            onChange: (e: { target: { value: string } }) =>
              set(v.map((x, j) => (j === i ? e.target.value : x))),
          };
          return (
            <label key={label}>
              {label}
              {kind?.includes('|') ? (
                <select {...props}>
                  {kind.split('|').map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              ) : kind === 'area' ? (
                <textarea rows={7} {...props} />
              ) : (
                <input type={kind ?? 'text'} step="any" {...props} />
              )}
            </label>
          );
        })}
        <button disabled={busy}>{busy ? w.busy : w.run}</button>
        {err && <p role="alert">{err}</p>}
      </form>
      <section aria-label={w.result} aria-live="polite">
        {typeof result === 'object' && !(result instanceof Blob) && result.view}
        {data && url && data.type.startsWith('image/') && <img src={url} alt={w.preview} />}
        {data && url && data.type.startsWith('audio/') && <audio controls src={url} />}
        {data && url && data.type.startsWith('video/') && <video controls src={url} />}
        {text && <pre>{text}</pre>}
        {result && (
          <div className="studioactions">
            {text && (
              <button onClick={() => void navigator.clipboard.writeText(text)}>{w.copy}</button>
            )}
            {(data || text) && (
              <button
                onClick={() =>
                  save(data ?? new Blob([text ?? '']), data instanceof File ? data.name : name)
                }
              >
                {w.save}
              </button>
            )}
            <button onClick={() => window.print()}>{w.print}</button>
          </div>
        )}
      </section>
    </div>
  );
}
