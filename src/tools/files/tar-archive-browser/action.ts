import type { Job } from '@/ui/LocalStudio';
import { prepare } from './logic';
import { archive } from '@/ui/studio';
export const run: Job = async (values, files) => {
  const v = prepare(values);
  const a = v[0]!;
  const file = files[0]!;
  return archive(file, a, false);
};
