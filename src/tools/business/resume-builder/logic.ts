import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 6 || values.some((x) => x.length > 2000000)) throw Error(w.limit);

  return values.map((x) => x.replaceAll('\r\n', '\n'));
}
