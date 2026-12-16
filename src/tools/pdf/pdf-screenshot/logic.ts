import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 5 || values.some((x) => x.length > 2000000)) throw Error(w.limit);
  if (!values[0]?.trim() || !Number.isFinite(Number(values[0]))) throw Error(w.error);
  if (!values[1]?.trim() || !Number.isFinite(Number(values[1]))) throw Error(w.error);
  if (!values[2]?.trim() || !Number.isFinite(Number(values[2]))) throw Error(w.error);
  if (!values[3]?.trim() || !Number.isFinite(Number(values[3]))) throw Error(w.error);
  if (!values[4]?.trim() || !Number.isFinite(Number(values[4]))) throw Error(w.error);
  return values.map((x) => x.replaceAll('\r\n', '\n'));
}
