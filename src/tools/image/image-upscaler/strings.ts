import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('image/image-upscaler', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Scale',
  label1: 'Sharpen %',
});
export const fields: Field[] = [
  [s.label0, '2', '2|4'],
  [s.label1, '30', 'number'],
];
