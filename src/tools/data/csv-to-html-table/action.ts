import type { Job } from '@/ui/LocalStudio';

import { prepare } from './logic';
import { csv, escapeText } from '@/ui/studio';
export const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  return (
    '<table style="border-collapse:collapse">\n' +
    (await csv(a))
      .map(
        (row, i) =>
          '<tr>' +
          row
            .map(
              (x) =>
                '<' +
                (i ? 'td' : 'th') +
                ' style="padding:8px;border:1px solid #bbb">' +
                escapeText(x) +
                '</' +
                (i ? 'td' : 'th') +
                '>',
            )
            .join('') +
          '</tr>',
      )
      .join('\n') +
    '\n</table>'
  );
};
