import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 1 || values.some((x) => x.length > 2000000)) throw Error(w.limit);

  return values.map((x) => x.replaceAll('\r\n', '\n'));
}

export const run = async (values: string[], files: File[] = []) => {
  const v = prepare(values);
  const a = v[0]!;
  const file = files[0]!;
  return new Blob(
    [
      new Uint8Array(
        await (
          await import('@/lib/vendor/qpdf')
        ).runQpdf({ input: file, password: a || undefined, args: { kind: 'linearize' } }),
      ),
    ],
    { type: 'application/pdf' },
  );
};
