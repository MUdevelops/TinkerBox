import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 2 || values.some((x) => x.length > 2000000)) throw Error(w.limit);
  if (!values[1]?.trim() || !Number.isFinite(Number(values[1]))) throw Error(w.error);
  return values.map((x) => x.replaceAll('\r\n', '\n'));
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const lines = a.match(/[^.!?。！？]+[.!?。！？]*/gu) ?? [];
  const freq = new Map<string, number>();
  const tokens = (s: string) => s.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) ?? [];
  for (const x of tokens(a)) freq.set(x, (freq.get(x) ?? 0) + 1);
  return lines
    .map((s, i) => ({
      s,
      i,
      rank:
        tokens(s).reduce((n: number, x: string) => n + (freq.get(x) ?? 0), 0) / Math.sqrt(s.length),
    }))
    .sort((x, y) => y.rank - x.rank)
    .slice(0, Math.max(1, +b))
    .sort((x, y) => x.i - y.i)
    .map((x) => x.s.trim())
    .join(' ');
};
