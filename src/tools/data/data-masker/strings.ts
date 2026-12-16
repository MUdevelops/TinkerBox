import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('data/data-masker', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'CSV',
  label1: 'Columns',
  label2: 'Replace with',
});
export const fields: Field[] = [
  [s.label0, 'Name,Email\nAli,ali@example.com', 'area'],
  [s.label1, 'Email', 'text'],
  [s.label2, '***', 'text'],
];
