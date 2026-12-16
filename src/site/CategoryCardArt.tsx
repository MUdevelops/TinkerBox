import Image from 'next/image';
import type { CategoryId } from '@/content/categories';

export function CategoryCardArt({ id }: { id: CategoryId }) {
  return (
    <span className="category-card-art block aspect-[3/2] overflow-hidden bg-sunken">
      <Image
        src={`/assets/categories/${id}.webp`}
        alt=""
        aria-hidden="true"
        width={540}
        height={360}
        unoptimized
        className="h-full w-full object-cover transition-transform duration-(--motion-short) ease-(--motion-enter) group-hover:scale-[1.035]"
      />
    </span>
  );
}
