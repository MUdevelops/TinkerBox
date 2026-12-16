import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('calc/download-time-calculator', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'File size',
  label1: 'Unit',
  label2: 'Speed Mbps',
});
export const fields: Field[] = [
  [s.label0, '1', 'number'],
  [s.label1, 'GB', 'GB|MB|TB|GiB'],
  [s.label2, '20', 'number'],
];
