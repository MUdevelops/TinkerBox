import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('security/encrypted-notepad', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Action',
  label1: 'Passphrase',
  label2: 'Note or encrypted text',
});
export const fields: Field[] = [
  [s.label0, 'Encrypt', 'Encrypt|Decrypt'],
  [s.label1, '', 'password'],
  [s.label2, '', 'area'],
];
