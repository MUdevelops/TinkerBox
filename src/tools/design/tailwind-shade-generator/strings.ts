import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('design/tailwind-shade-generator', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Seed',
});
export const fields: Field[] = [[s.label0, '#2468cc', 'color']];
