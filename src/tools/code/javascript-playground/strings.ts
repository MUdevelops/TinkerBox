import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('code/javascript-playground', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'JavaScript',
});
export const fields: Field[] = [[s.label0, 'console.log(6 * 7)', 'area']];
