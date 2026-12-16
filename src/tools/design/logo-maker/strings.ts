import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('design/logo-maker', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Brand',
  label1: 'Shape',
  label2: 'Accent',
  label3: 'Text color',
});
export const fields: Field[] = [
  [s.label0, 'Studio', 'text'],
  [s.label1, 'Circle', 'Circle|Square|Diamond'],
  [s.label2, '#f49a35', 'color'],
  [s.label3, '#16233d', 'color'],
];
