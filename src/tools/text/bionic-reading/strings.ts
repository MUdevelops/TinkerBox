import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('text/bionic-reading', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Text',
});
export const fields: Field[] = [[s.label0, 'Read at your own pace.', 'area']];
