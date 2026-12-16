import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('text/handwriting-generator', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Text',
  label1: 'Ink',
});
export const fields: Field[] = [
  [s.label0, 'Dear friend,\nGreetings from Lahore.', 'area'],
  [s.label1, '#214779', 'color'],
];
