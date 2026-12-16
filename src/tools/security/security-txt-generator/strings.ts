import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('security/security-txt-generator', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  part0: '\nCanonical: https://',
  part1: '\nExpires: ',
  part2: 'Contact: mailto:',
  label0: 'Contact email',
  label1: 'Domain',
  label2: 'Valid days',
});
export const fields: Field[] = [
  [s.label0, 'security@example.com', 'text'],
  [s.label1, 'example.com', 'text'],
  [s.label2, '180', 'number'],
];
