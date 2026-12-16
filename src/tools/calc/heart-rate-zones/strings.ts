import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('calc/heart-rate-zones', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  part0: 'Zone ',
  label0: 'Age',
  label1: 'Resting BPM',
});
export const fields: Field[] = [
  [s.label0, '30', 'number'],
  [s.label1, '65', 'number'],
];
