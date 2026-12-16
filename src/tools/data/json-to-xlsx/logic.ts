import { s as copy } from './strings';

import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 1 || values.some((x) => x.length > 2000000)) throw Error(w.limit);

  return values.map((x) => x.replaceAll('\r\n', '\n'));
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const a = v[0]!;
  const rows = JSON.parse(a);
  if (!Array.isArray(rows) || !rows.length || rows.some((x) => !x || typeof x !== 'object'))
    throw Error(w.error);
  const x = await import('xlsx');
  const book = x.utils.book_new();
  x.utils.book_append_sheet(book, x.utils.json_to_sheet(rows), copy.part0);
  return new Blob([x.write(book, { type: 'array', bookType: 'xlsx' })], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
};
