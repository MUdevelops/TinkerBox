import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('security/cookie-inspector', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  part0: 'SameSite=None requires Secure',
  part1: 'No SameSite',
  part2: 'Missing HttpOnly',
  part3: 'Missing Secure',
  label0: 'Cookie headers',
});
export const fields: Field[] = [
  [s.label0, 'Set-Cookie: session=123; HttpOnly; SameSite=None', 'area'],
];
