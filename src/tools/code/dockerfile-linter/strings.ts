import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('code/dockerfile-linter', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  part0: 'No matching warnings',
  part1: 'Set a non-root USER',
  part2: 'Use build secrets',
  part3: 'Avoid recommended packages',
  part4: 'Prefer COPY for local files',
  part5: 'Pin the image version',
  label0: 'Dockerfile',
});
export const fields: Field[] = [[s.label0, 'FROM node:latest\nCOPY . .', 'area']];
