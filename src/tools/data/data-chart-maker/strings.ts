import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('data/data-chart-maker', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  label0: 'Chart',
  label1: 'CSV with header',
});
export const fields: Field[] = [
  [s.label0, 'Bar', 'Bar|Line|Pie|Scatter|Histogram'],
  [s.label1, 'Month,Orders\nJan,20\nFeb,38\nMar,29', 'area'],
];
