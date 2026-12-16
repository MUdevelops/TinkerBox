import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('media/audio-reverb-echo', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Effect',
  label1: 'Delay ms',
  label2: 'Mix %',
});
export const fields: Field[] = [
  [s.label0, 'Echo', 'Echo|Reverb'],
  [s.label1, '250', 'number'],
  [s.label2, '30', 'number'],
];
