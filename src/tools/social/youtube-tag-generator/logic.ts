import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 1 || values.some((x) => x.length > 2000000)) throw Error(w.limit);

  return values.map((x) => x.replaceAll('\r\n', '\n'));
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const a = v[0]!;
  const list = a.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const tags = new Set([list.join(' ')]);
  for (const n of [3, 2, 1])
    for (let i = 0; i + n <= list.length && tags.size < 30; i++)
      tags.add(list.slice(i, i + n).join(' '));
  return [...tags].filter((t) => t.length > 2).join(', ');
};
