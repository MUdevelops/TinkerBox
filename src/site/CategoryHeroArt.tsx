import Image from 'next/image';
import type { CategoryId } from '@/content/categories';
export function CategoryHeroArt({ id }: { id: CategoryId }) {
  return (
    <div className="category-hero-art">
      <Image
        priority
        alt=""
        width={1024}
        height={576}
        className="w-full animate-rise rounded-xl"
        src={`/assets/categories/${id}.webp`}
      />
    </div>
  );
}
