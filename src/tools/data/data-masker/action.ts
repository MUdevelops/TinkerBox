import type { Job } from '@/ui/LocalStudio';
import { s as w } from './strings';
import { prepare } from './logic';
import { csv } from '@/ui/studio';
export const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const c = v[2]!;
  const rows = await csv(a);
  const columns = b.split(',').map((k) => rows[0]!.indexOf(k.trim()));
  if (columns.includes(-1)) throw Error(w.error);
  return (await import('papaparse')).unparse(
    rows.map((row, i) => row.map((v, j) => (i && columns.includes(j) ? c : v))),
    { escapeFormulae: true },
  );
};
