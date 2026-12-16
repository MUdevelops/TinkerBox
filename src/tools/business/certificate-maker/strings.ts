import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('business/certificate-maker', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Award',
  label1: 'Recipient',
  label2: 'Achievement',
  label3: 'Date',
  label4: 'Signed by',
});
export const fields: Field[] = [
  [s.label0, 'Certificate of achievement', 'text'],
  [s.label1, 'Name', 'text'],
  [s.label2, 'Completed the workshop', 'text'],
  [s.label3, '2026-12-15', 'text'],
  [s.label4, 'Organiser', 'text'],
];
