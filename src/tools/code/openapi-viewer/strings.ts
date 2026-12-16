import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('code/openapi-viewer', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'OpenAPI JSON or YAML',
});
export const fields: Field[] = [
  [s.label0, '{"paths":{"/users":{"get":{"summary":"List users"}}}}', 'area'],
];
