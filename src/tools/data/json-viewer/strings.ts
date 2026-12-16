import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('data/json-viewer', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'JSON',
  label1: 'Search',
});
export const fields: Field[] = [
  [s.label0, '{"order":[1,2,3]}', 'area'],
  [s.label1, '', 'text'],
];
