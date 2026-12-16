import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('calc/spin-the-wheel', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Choices',
});
export const fields: Field[] = [[s.label0, 'Ali\nSara\nAmir', 'area']];
