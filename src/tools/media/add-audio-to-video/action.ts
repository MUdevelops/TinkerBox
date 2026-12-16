import type { Job } from '@/ui/LocalStudio';
import { prepare } from './logic';
import { video } from '@/ui/studio';
export const run: Job = async (values, files) => {
  const v = prepare(values);
  return video(files, v, false);
};
