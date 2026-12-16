import { s as copy } from './strings';

import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 2 || values.some((x) => x.length > 2000000)) throw Error(w.limit);
  if (!values[0]?.trim() || !Number.isFinite(Number(values[0]))) throw Error(w.error);
  if (!values[1]?.trim() || !Number.isFinite(Number(values[1]))) throw Error(w.error);
  return values.map((x) => x.replaceAll('\r\n', '\n'));
}
export function positive(values: string[]) {
  const nums = values.map(Number);
  if (nums.some((x) => !(x > 0))) throw Error(w.error);
  return nums as [number, number, number, number, number, number, number];
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const [age, rest] = positive(v);
  const reserve = 220 - age - rest;
  if (reserve <= 0 || age > 110) throw Error(w.error);
  return [50, 60, 70, 80, 90]
    .map(
      (p, i) =>
        copy.part0 +
        (i + 1) +
        ' · ' +
        Math.round(rest + (reserve * p) / 100) +
        '–' +
        Math.round(rest + (reserve * (p + 10)) / 100) +
        ' bpm',
    )
    .join('\n');
};
