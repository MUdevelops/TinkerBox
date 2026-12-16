import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('calc/paint-tile-calculator', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  part0: ' L\nFloor tiles ',
  part1: 'Paint (walls) ',
  label0: 'Length m',
  label1: 'Width m',
  label2: 'Height m',
  label3: 'Coats',
  label4: 'Coverage m\u00b2/L',
  label5: 'Tile side cm',
  label6: 'Waste %',
});
export const fields: Field[] = [
  [s.label0, '5', 'number'],
  [s.label1, '4', 'number'],
  [s.label2, '3', 'number'],
  [s.label3, '2', 'number'],
  [s.label4, '10', 'number'],
  [s.label5, '30', 'number'],
  [s.label6, '10', 'number'],
];
