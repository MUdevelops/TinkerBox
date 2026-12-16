import { s as copy } from './strings';

import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 1 || values.some((x) => x.length > 2000000)) throw Error(w.limit);

  return values.map((x) => x.replaceAll('\r\n', '\n'));
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const a = v[0]!;
  return a
    .split('\n')
    .map((line) => {
      const parts = line
        .replace(/^(set-)?cookie:\s*/i, '')
        .split(';')
        .map((s) => s.trim());
      const flags = parts.map((s) => s.toLowerCase());
      return (
        parts.map((p) => p.split('=')[0]).join(', ') +
        (/^cookie:/i.test(line)
          ? ' · request header, flags unavailable'
          : '\n' +
            [
              !flags.includes('secure') && copy.part3,
              !flags.includes('httponly') && copy.part2,
              !flags.some((x) => x.startsWith('samesite=')) && copy.part1,
              flags.includes('samesite=none') && !flags.includes('secure') && copy.part0,
            ]
              .filter(Boolean)
              .join('\n'))
      );
    })
    .join('\n\n');
};
