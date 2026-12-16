import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('media/add-audio-to-video', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Music volume %',
  label1: 'Original volume %',
});
export const fields: Field[] = [
  [s.label0, '75', 'number'],
  [s.label1, '60', 'number'],
];
