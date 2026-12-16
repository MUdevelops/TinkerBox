import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('image/remove-watermark-from-image', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Left %',
  label1: 'Top %',
  label2: 'Width %',
  label3: 'Height %',
});
export const fields: Field[] = [
  [s.label0, '30', 'number'],
  [s.label1, '30', 'number'],
  [s.label2, '15', 'number'],
  [s.label3, '10', 'number'],
];
