import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('files/font-converter', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Preview',
});
export const fields: Field[] = [[s.label0, 'Pack my box with five dozen liquor jugs', 'text']];
