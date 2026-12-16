import type { Job } from '@/ui/LocalStudio';
import { prepare } from './logic';
import { palette } from '@/ui/studio';
export const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  return palette(a, false);
};
