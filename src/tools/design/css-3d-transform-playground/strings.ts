import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('design/css-3d-transform-playground', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  part0: 'transform: ',
  label0: 'Label',
  label1: 'Rotate X',
  label2: 'Rotate Y',
  label3: 'Translate X',
  label4: 'Perspective',
});
export const fields: Field[] = [
  [s.label0, 'TinkerBox', 'text'],
  [s.label1, '12', 'number'],
  [s.label2, '24', 'number'],
  [s.label3, '15', 'number'],
  [s.label4, '600', 'number'],
];
