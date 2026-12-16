import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('image/color-splash-effect', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Color',
  label1: 'Tolerance',
});
export const fields: Field[] = [
  [s.label0, '#ef3344', 'color'],
  [s.label1, '115', 'number'],
];
