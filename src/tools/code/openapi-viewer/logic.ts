import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 1 || values.some((x) => x.length > 2000000)) throw Error(w.limit);

  return values.map((x) => x.replaceAll('\r\n', '\n'));
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const a = v[0]!;
  const spec = (await import('js-yaml')).load(a) as {
    paths: Record<string, Record<string, { summary?: string; description?: string }>>;
  };
  return Object.entries(spec.paths)
    .flatMap(([path, ops]) =>
      Object.entries(ops)
        .filter(([op]) => /^(get|post|put|patch|delete|options|head|trace)$/i.test(op))
        .map(
          ([op, data]) =>
            op.toUpperCase() + ' ' + path + '\n' + (data.summary ?? data.description ?? ''),
        ),
    )
    .join('\n\n');
};
