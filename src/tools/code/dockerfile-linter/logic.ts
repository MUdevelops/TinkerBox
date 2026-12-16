import { s as copy } from './strings';

import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 1 || values.some((x) => x.length > 2000000)) throw Error(w.limit);

  return values.map((x) => x.replaceAll('\r\n', '\n'));
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const a = v[0]!;
  const issues: string[] = [];
  a.split(/\r?\n/).forEach((line, i) => {
    for (const [pattern, msg] of [
      [/^FROM .*:latest/i, copy.part5],
      [/^ADD /i, copy.part4],
      [/^RUN .*apt-get install (?!.*--no-install-recommends)/i, copy.part3],
      [/^(ENV|ARG).*?(PASSWORD|TOKEN|SECRET)/i, copy.part2],
    ] as const)
      if (pattern.test(line.trim())) issues.push(i + 1 + ' · ' + msg);
  });
  if (!/^USER\s+(?!root\b|0\b)/im.test(a)) issues.push(copy.part1);
  return issues.join('\n') || copy.part0;
};
