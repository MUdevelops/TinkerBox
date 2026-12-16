import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('media/video-to-vertical', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Fill',
  label1: 'Background',
});
export const fields: Field[] = [
  [s.label0, 'Blur', 'Blur|Solid'],
  [s.label1, '#121931', 'color'],
];
