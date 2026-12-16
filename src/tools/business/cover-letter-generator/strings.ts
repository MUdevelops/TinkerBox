import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('business/cover-letter-generator', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  part0: 'Sincerely,\n',
  part1: ' position at ',
  part2: 'I am applying for the ',
  part3: 'Dear ',
  label0: 'Recipient',
  label1: 'Role',
  label2: 'Company',
  label3: 'Experience',
  label4: 'Closing',
  label5: 'Your name',
});
export const fields: Field[] = [
  [s.label0, 'Hiring manager', 'text'],
  [s.label1, 'Designer', 'text'],
  [s.label2, 'Company', 'text'],
  [s.label3, 'My experience includes\u2026', 'area'],
  [s.label4, 'Thank you for your time.', 'area'],
  [s.label5, 'Applicant', 'text'],
];
