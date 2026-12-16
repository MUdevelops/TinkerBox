import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('security/secret-leak-scanner', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  part0: 'No pattern matched. Manual review is still needed.',
  part1: 'Line ',
  label0: 'Code or configuration',
});
export const fields: Field[] = [[s.label0, '', 'area']];
