import type { Job } from '@/ui/LocalStudio';
import { prepare } from './logic';
import { chart, csv } from '@/ui/studio';
export const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  return chart(a, await csv(b));
};
