import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 3 || values.some((x) => x.length > 2000000)) throw Error(w.limit);

  return values.map((x) => x.replaceAll('\r\n', '\n'));
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const c = v[2]!;
  const date = new Date(a + 'T00:00:00Z');
  return (await import('papaparse')).unparse(
    c.split('\n').map((post, i) => ({
      Date: new Date(+date + i * 86400000).toISOString().slice(0, 10),
      Channel: b,
      Post: post,
    })),
    { escapeFormulae: true },
  );
};
