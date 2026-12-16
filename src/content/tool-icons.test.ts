import { expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { registryEntries } from '@/generated/registry';
import { isCategoryId } from './categories';
import { icons } from './tool-icons';
it('resolves preset hosts, actual images or category marks', () => {
  for (const { category, slug, preset } of registryEntries) {
    const id = category + '/' + slug;
    const file = icons[id];
    if (preset) expect(file).toBe(icons[preset]);
    if (file) expect(existsSync('public/assets/tool-icons/' + file + '.webp')).toBe(true);
    else expect(isCategoryId(category)).toBe(true);
  }
});
