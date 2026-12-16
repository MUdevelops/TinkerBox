import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('pdf/web-optimize-pdf', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'PDF password (optional)',
});
export const fields: Field[] = [[s.label0, '', 'password']];
