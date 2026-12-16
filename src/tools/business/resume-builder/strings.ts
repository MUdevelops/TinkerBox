import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('business/resume-builder', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Name',
  label1: 'Contact',
  label2: 'Profile',
  label3: 'Experience',
  label4: 'Education',
  label5: 'Skills',
});
export const fields: Field[] = [
  [s.label0, 'Your name', 'text'],
  [s.label1, 'Email \u00b7 City', 'text'],
  [s.label2, 'Professional summary', 'area'],
  [s.label3, 'Role and accomplishments', 'area'],
  [s.label4, 'Qualifications', 'area'],
  [s.label5, 'Skills', 'area'],
];
