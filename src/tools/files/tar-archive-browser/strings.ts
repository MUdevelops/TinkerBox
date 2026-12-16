import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('files/tar-archive-browser', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Name contains (optional)',
});
export const fields: Field[] = [[s.label0, '', 'text']];
