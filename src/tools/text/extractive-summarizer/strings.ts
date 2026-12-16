import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('text/extractive-summarizer', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Article',
  label1: 'Sentences',
});
export const fields: Field[] = [
  [s.label0, 'The city has a park. Trees fill the park. The city planted more trees.', 'area'],
  [s.label1, '2', 'number'],
];
