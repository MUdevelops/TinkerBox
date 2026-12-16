import type { Metadata } from 'next';
import Image from 'next/image';
import { categories } from '@/content/categories';
import { CategoryMark } from '@/site/CategoryIcon';
import { SEARCH_ANSWER_ID } from '@/site/file-entry-ids';
import {
  HOME_SEARCH_ICON_CLASS,
  HOME_SEARCH_LOOK,
  homeSearchWords,
} from '@/site/home-search-words';
import { Search, X } from '@/site/icons';
import { Link } from '@/site/Link';
import { NotFoundSearch } from '@/site/PaletteMount';
import { toolCount } from '@/site/registry';
import { s } from '@/strings/site/pages';

export const metadata: Metadata = {
  title: s.pageNotFound,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 pb-10 sm:px-6 sm:pt-16">
      <section className="grid items-center gap-2 overflow-hidden rounded-2xl border border-line bg-surface p-5 shadow-lift sm:p-8 md:grid-cols-[minmax(0,0.95fr)_minmax(20rem,1.05fr)] md:gap-6">
        <div className="relative z-10 text-center md:text-left">
          <p className="label-caps">{s.error404}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {s.thatPageIsNot}
          </h1>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-ink-soft md:mx-0">
            {s.theAddressMayBe}
          </p>
          <div className="mx-auto mt-6 max-w-xl md:mx-0">
            <NotFoundSearch
              words={homeSearchWords(toolCount())}
              look={HOME_SEARCH_LOOK}
              icon={
                <span className={HOME_SEARCH_ICON_CLASS}>
                  <Search aria-hidden="true" />
                </span>
              }
              clearIcon={<X aria-hidden="true" />}
            />
            <div id={SEARCH_ANSWER_ID} />
          </div>
          <p className="mt-5">
            <Link href="/" className="text-[13px] font-medium text-accent-text hover:underline">
              {s.backToTheHomePage}
            </Link>
          </p>
        </div>
        <Image
          src="/assets/hero/scene-404.webp"
          alt=""
          width={1752}
          height={897}
          unoptimized
          className="mx-auto w-full max-w-[38rem] animate-rise"
        />
      </section>
      <ul className="mt-8 flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <li key={category.id}>
            <Link
              href={`/${category.id}/`}
              className="flex h-9 press items-center gap-2 rounded-md border border-line bg-surface pr-3 pl-1.5 text-[13px] font-medium text-ink-soft shadow-lift hover:border-line-strong hover:text-ink"
            >
              <CategoryMark id={category.id} size="sm" />
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
