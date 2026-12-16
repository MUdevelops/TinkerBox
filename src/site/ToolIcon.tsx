import { aliases } from '@/content/tool-icons';
import { isCategoryId } from '@/content/categories';
import { CategoryMark } from './CategoryIcon';
import Image from 'next/image';
export function ToolIcon({ id, size = 32 }: { id: string; size?: number }) {
  const key = id.replace(/^\/|\/$/g, '');
  const host = Object.hasOwn(aliases, key) ? aliases[key] : key;
  const cat = key.split('/')[0] ?? '';
  if (!host)
    return isCategoryId(cat) ? <CategoryMark id={cat} size={size < 32 ? 'sm' : 'md'} /> : null;
  return (
    <Image
      src={`/assets/tool-icons/${host}.webp`}
      alt=""
      width={size}
      height={size}
      unoptimized
      loading="lazy"
      decoding="async"
      className="shrink-0 object-contain"
    />
  );
}
