import { s as copy } from './strings';

import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 3 || values.some((x) => x.length > 2000000)) throw Error(w.limit);
  if (!values[2]?.trim() || !Number.isFinite(Number(values[2]))) throw Error(w.error);
  return values.map((x) => x.replaceAll('\r\n', '\n'));
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const c = v[2]!;
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a) ||
    !/^([\w-]+\.)+[a-z]+$/i.test(b) ||
    !(+c > 0 && +c <= 365)
  )
    throw Error(w.error);
  return (
    copy.part2 +
    a +
    copy.part1 +
    new Date(Date.now() + 86400000 * +c).toISOString() +
    copy.part0 +
    b +
    '/.well-known/security.txt\n'
  );
};
