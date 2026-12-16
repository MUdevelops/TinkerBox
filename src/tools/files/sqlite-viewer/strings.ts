import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('files/sqlite-viewer', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Read-only SQL',
});
export const fields: Field[] = [
  [s.label0, 'SELECT name, type FROM sqlite_master ORDER BY name', 'area'],
];
