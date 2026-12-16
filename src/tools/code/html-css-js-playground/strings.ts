import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('code/html-css-js-playground', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'HTML',
  label1: 'CSS',
  label2: 'JavaScript',
});
export const fields: Field[] = [
  [s.label0, '<h1>Hello</h1>', 'area'],
  [s.label1, 'h1 {color: teal}', 'area'],
  [s.label2, 'console.log(42)', 'area'],
];
