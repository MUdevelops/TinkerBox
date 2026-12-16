import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('social/content-calendar', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Start date',
  label1: 'Channel',
  label2: 'One post per day',
});
export const fields: Field[] = [
  [s.label0, '2026-12-15', 'text'],
  [s.label1, 'Instagram', 'text'],
  [s.label2, 'First post\nSecond post', 'area'],
];
