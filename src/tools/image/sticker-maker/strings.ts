import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('image/sticker-maker', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Outline px',
  label1: 'Background',
});
export const fields: Field[] = [
  [s.label0, '14', 'number'],
  [s.label1, 'Keep transparency', 'Keep transparency|Remove white'],
];
