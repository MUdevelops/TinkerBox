import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('text/readability-score', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  part0: '\nOver 20 words\n',
  part1: '\nGrade ≈ ',
  part2: 'Reading ease ≈ ',
  label0: 'English text',
});
export const fields: Field[] = [
  [s.label0, 'The sun is bright. We can see the stars at night.', 'area'],
];
