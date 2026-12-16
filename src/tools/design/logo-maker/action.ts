import type { Job } from '@/ui/LocalStudio';
import { prepare } from './logic';
import { graphic, escapeText } from '@/ui/studio';
export const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const c = v[2]!;
  const d = v[3]!;
  return graphic(
    '<g fill="' +
      c +
      '">' +
      (b === 'Circle'
        ? '<circle cx="85" cy="150" r="58"/>'
        : '<rect x="35" y="100" width="100" height="100" rx="14" transform="rotate(' +
          (b === 'Diamond' ? 45 : 0) +
          ' 85 150)"/>') +
      '</g><text x="172" y="172" font-family="sans-serif" font-size="64" fill="' +
      d +
      '">' +
      escapeText(a) +
      '</text>',
  );
};
