import type { Job } from '@/ui/LocalStudio';
import { prepare } from './logic';
import { photo } from '@/ui/studio';
export const run: Job = async (values, files) => {
  const v = prepare(values);
  const file = files[0]!;
  return photo(file, 'sticker', v);
};
