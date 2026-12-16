import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 3 || values.some((x) => x.length > 2000000)) throw Error(w.limit);
  if (!values[0]?.trim() || !Number.isFinite(Number(values[0]))) throw Error(w.error);
  if (!values[2]?.trim() || !Number.isFinite(Number(values[2]))) throw Error(w.error);
  return values.map((x) => x.replaceAll('\r\n', '\n'));
}
export function positive(values: string[]) {
  const nums = values.map(Number);
  if (nums.some((x) => !(x > 0))) throw Error(w.error);
  return nums as [number, number, number, number, number, number, number];
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const c = v[2]!;
  const [n, speed] = positive([a, c]);
  const seconds = (n * ({ GB: 1000, MB: 1, TB: 1e6, GiB: 1073.741824 }[b] ?? 1) * 8) / speed;
  return (
    Math.floor(seconds / 3600) +
    ' h ' +
    Math.floor((seconds / 60) % 60) +
    ' min ' +
    (seconds % 60).toFixed(2) +
    ' s'
  );
};
