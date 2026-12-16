import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('image/image-redactor', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Left %',
  label1: 'Top %',
  label2: 'Width %',
  label3: 'Height %',
  label4: 'Mode',
});
export const fields: Field[] = [
  [s.label0, '25', 'number'],
  [s.label1, '25', 'number'],
  [s.label2, '40', 'number'],
  [s.label3, '30', 'number'],
  [s.label4, 'Pixelate', 'Pixelate|Blur'],
];
