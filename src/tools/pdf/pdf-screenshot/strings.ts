import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('pdf/pdf-screenshot', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Page',
  label1: 'Left %',
  label2: 'Top %',
  label3: 'Width %',
  label4: 'Height %',
});
export const fields: Field[] = [
  [s.label0, '1', 'number'],
  [s.label1, '0', 'number'],
  [s.label2, '0', 'number'],
  [s.label3, '100', 'number'],
  [s.label4, '100', 'number'],
];
