import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('data/json-to-xlsx', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  part0: 'Data',
  label0: 'JSON array',
});
export const fields: Field[] = [[s.label0, '[{"Name":"Ali","Score":8}]', 'area']];
