import { s as copy } from './strings';

import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 1 || values.some((x) => x.length > 2000000)) throw Error(w.limit);

  return values.map((x) => x.replaceAll('\r\n', '\n'));
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const a = v[0]!;
  const sentences = a.split(/[.!?]+/).filter((x) => x.trim());
  const words = a.toLowerCase().match(/[a-z]+/g) ?? [];
  if (!words.length || !sentences.length) throw Error(w.error);
  const ratio = words.length / sentences.length;
  const avg =
    words.reduce(
      (sum: number, x: string) =>
        sum + Math.max(1, x.replace(/e$/, '').match(/[aeiouy]+/g)?.length ?? 0),
      0,
    ) / words.length;
  return (
    copy.part2 +
    (206.835 - 1.015 * ratio - 84.6 * avg).toFixed(1) +
    copy.part1 +
    (0.39 * ratio + 11.8 * avg - 15.59).toFixed(1) +
    copy.part0 +
    sentences.filter((s) => s.trim().split(/\s+/).length > 20).join('\n')
  );
};
