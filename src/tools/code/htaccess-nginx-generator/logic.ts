import { s as copy } from './strings';

import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 4 || values.some((x) => x.length > 2000000)) throw Error(w.limit);
  if (!values[3]?.trim() || !Number.isFinite(Number(values[3]))) throw Error(w.error);
  return values.map((x) => x.replaceAll('\r\n', '\n'));
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const c = v[2]!;
  const d = v[3]!;
  if (!/^\/[\w./-]*$/.test(b) || !/^https?:\/\/[\w./-]+$/.test(c) || !/^\d+$/.test(d))
    throw Error(w.error);
  return a === 'Apache'
    ? copy.part1 + b + ' ' + c + copy.part0 + d + copy.deflate
    : 'location = ' +
        b +
        ' { return 301 ' +
        c +
        '; }\ngzip on;\nexpires ' +
        d +
        's;\nadd_header X-Content-Type-Options nosniff always;';
};
