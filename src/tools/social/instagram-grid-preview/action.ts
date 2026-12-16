import type { Job } from '@/ui/LocalStudio';
import { prepare } from './logic';
import { grid } from '@/ui/studio';
export const run: Job = async (values, files) => {
  const v = prepare(values);
  const a = v[0]!;
  return grid(a === 'Newest first' ? [...files].reverse() : files);
};
