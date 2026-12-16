import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('pdf/pdf-presentation-mode', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'First page',
});
export const fields: Field[] = [[s.label0, '1', 'number']];
