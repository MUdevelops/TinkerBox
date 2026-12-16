import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('business/okr-planner', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Objective',
  label1: 'Key results (name, current, target)',
});
export const fields: Field[] = [
  [s.label0, 'Launch the site', 'text'],
  [s.label1, 'Pages,12,24\nReviews,1,4', 'area'],
];
