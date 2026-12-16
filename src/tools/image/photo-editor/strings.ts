import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('image/photo-editor', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Brightness %',
  label1: 'Contrast %',
  label2: 'Filter',
  label3: 'Caption',
  label4: 'Trim edges %',
});
export const fields: Field[] = [
  [s.label0, '100', 'number'],
  [s.label1, '100', 'number'],
  [s.label2, 'Normal', 'Normal|Grayscale|Sepia'],
  [s.label3, '', 'text'],
  [s.label4, '0', 'number'],
];
