import { defineStrings } from '@/lib/strings';
import type { Field } from '@/ui/LocalStudio';
export const s = defineStrings('code/htaccess-nginx-generator', {
  error: 'Check the values and try again.',
  limit: 'The input exceeds the size limit.',
  preview: 'Preview',
  part0: '\nHeader set X-Content-Type-Options nosniff\nHeader set Cache-Control "max-age=',
  deflate: '"\nAddOutputFilterByType DEFLATE text/html text/css',
  part1: 'Redirect 301 ',
  label0: 'Server',
  label1: 'Old path',
  label2: 'Destination',
  label3: 'Cache seconds',
});
export const fields: Field[] = [
  [s.label0, 'Nginx', 'Nginx|Apache'],
  [s.label1, '/old', 'text'],
  [s.label2, 'https://example.com/new', 'text'],
  [s.label3, '86400', 'number'],
];
