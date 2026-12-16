import { s as copy } from './strings';

import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 1 || values.some((x) => x.length > 2000000)) throw Error(w.limit);

  return values.map((x) => x.replaceAll('\r\n', '\n'));
}

export const run = async (values: string[], files: File[] = []) => {
  const v = prepare(values);
  const a = v[0]!;
  const file = files[0]!;
  const { PDFDocument, PDFName, PDFArray, PDFDict } = await import('pdf-lib');
  const doc = await PDFDocument.load(await file.arrayBuffer());
  let count = 0;
  for (const page of doc.getPages()) {
    const list = page.node.lookupMaybe(PDFName.of(copy.part4), PDFArray);
    if (!list) continue;
    for (let i = list.size() - 1; i >= 0; i--) {
      const obj = list.lookup(i);
      if (!(obj instanceof PDFDict)) continue;
      const type = String(obj.get(PDFName.of(copy.part3))).slice(1);
      if ([copy.part2, copy.part1].includes(type) && (type === a || a === 'Both')) {
        list.remove(i);
        count++;
      }
    }
  }
  if (!count) throw Error(copy.part0);
  return new Blob([new Uint8Array(await doc.save())], { type: 'application/pdf' });
};
