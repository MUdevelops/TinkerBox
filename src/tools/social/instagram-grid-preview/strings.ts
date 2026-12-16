import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('social/instagram-grid-preview', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Order',
});
export const fields: Field[] = [[s.label0, 'Newest first', 'Newest first|Selected order']];
