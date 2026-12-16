import { s as copy } from './strings';

import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 1 || values.some((x) => x.length > 2000000)) throw Error(w.limit);

  return values.map((x) => x.replaceAll('\r\n', '\n'));
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const a = v[0]!;
  return (
    a
      .split('\n')
      .flatMap((line, i) =>
        /(?:AKIA[A-Z0-9]{16}|gh[pousr]_[\w]{24,}|sk-[\w-]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:api[_-]?key|secret|password|token)\s*[:=]\s*['"]?[^\s'"]{8,})/i.test(
          line,
        )
          ? [copy.part1 + (i + 1) + ' · possible credential — value hidden']
          : [],
      )
      .join('\n') || copy.part0
  );
};
