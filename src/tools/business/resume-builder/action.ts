import type { Job } from '@/ui/LocalStudio';
import { prepare } from './logic';
import { paper } from '@/ui/studio';
export const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const c = v[2]!;
  const d = v[3]!;
  const e = v[4]!;
  const f = v[5]!;
  return paper(a, [b, c, d, e, f]);
};
