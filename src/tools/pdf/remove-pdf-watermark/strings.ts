import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('pdf/remove-pdf-watermark', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  part0: 'No matching stamp annotations. Flattened artwork cannot be removed.',
  part1: 'Watermark',
  part2: 'Stamp',
  part3: 'Subtype',
  part4: 'Annots',
  label0: 'Annotation type',
});
export const fields: Field[] = [[s.label0, 'Watermark', 'Watermark|Stamp|Both']];
