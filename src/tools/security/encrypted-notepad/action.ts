import type { Job } from '@/ui/LocalStudio';
import { prepare } from './logic';
import { cryptNote } from '@/ui/studio';
export const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const c = v[2]!;
  return cryptNote(a, b, c);
};
