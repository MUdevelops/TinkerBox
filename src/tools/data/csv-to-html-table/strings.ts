import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('data/csv-to-html-table', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'CSV',
});
export const fields: Field[] = [[s.label0, 'Name,Score\nAli,9', 'area']];
