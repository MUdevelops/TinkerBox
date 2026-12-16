import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('social/whatsapp-link-generator', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'International phone',
  label1: 'Message',
});
export const fields: Field[] = [
  [s.label0, '+923001234567', 'text'],
  [s.label1, 'Hello', 'area'],
];
