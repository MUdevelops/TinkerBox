import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('social/youtube-tag-generator', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Video title',
});
export const fields: Field[] = [[s.label0, 'How to edit photos on your phone', 'text']];
