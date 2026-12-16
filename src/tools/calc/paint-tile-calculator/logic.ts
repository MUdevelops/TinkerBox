import { s as copy } from './strings';

import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 7 || values.some((x) => x.length > 2000000)) throw Error(w.limit);
  if (!values[0]?.trim() || !Number.isFinite(Number(values[0]))) throw Error(w.error);
  if (!values[1]?.trim() || !Number.isFinite(Number(values[1]))) throw Error(w.error);
  if (!values[2]?.trim() || !Number.isFinite(Number(values[2]))) throw Error(w.error);
  if (!values[3]?.trim() || !Number.isFinite(Number(values[3]))) throw Error(w.error);
  if (!values[4]?.trim() || !Number.isFinite(Number(values[4]))) throw Error(w.error);
  if (!values[5]?.trim() || !Number.isFinite(Number(values[5]))) throw Error(w.error);
  if (!values[6]?.trim() || !Number.isFinite(Number(values[6]))) throw Error(w.error);
  return values.map((x) => x.replaceAll('\r\n', '\n'));
}
export function positive(values: string[]) {
  const nums = values.map(Number);
  if (nums.some((x) => !(x > 0))) throw Error(w.error);
  return nums as [number, number, number, number, number, number, number];
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const [l, m, h, n, r, t, u] = positive(v);
  return (
    copy.part1 +
    ((2 * (l + m) * h * n) / r).toFixed(2) +
    copy.part0 +
    Math.ceil((l * m * (1 + u / 100)) / (t / 100) ** 2)
  );
};
