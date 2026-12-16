import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('code/json-to-code-classes', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  part0: 'Any',
  part1: 'Any?',
  part2: 'Double',
  part3: 'Double',
  part4: 'Bool',
  part5: 'Boolean',
  part6: 'String',
  part7: 'String',
  part8: 'String',
  part9: 'Swift',
  part10: 'Go',
  part11: 'Dart',
  part12: 'Kotlin',
  part13: 'Python',
  label0: 'Language',
  label1: 'JSON',
});
export const fields: Field[] = [
  [s.label0, 'Python', 'Python|Kotlin|Dart|Go|Swift'],
  [s.label1, ' {"name":"Ali","age":22}', 'area'],
];
