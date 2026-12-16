import { s } from '@/strings/site/home-search';

/** What the home search field says. Built on the server and passed as props. */
export type HomeSearchWords = {
  label: string;
  placeholder: string;
  matchingTools: string;
  clear: string;
  couldNotLoad: string;
};

/**
 * The words of the home search field, for the pages that render it. They travel as props so
 * that the strings table stays out of the page's script (see docs/ARCHITECTURE.md, "Page
 * weight"), as the header's and the palette's words do.
 */
export function homeSearchWords(toolCount: number): HomeSearchWords {
  return {
    label: s.searchTools(toolCount),
    placeholder: s.whatDoYouNeedTo,
    matchingTools: s.matchingTools,
    clear: s.clearSearch,
    couldNotLoad: s.searchCouldNotLoad,
  };
}

/** How the home search field is drawn: class names, built on the server like its words. */
export type HomeSearchLook = {
  box: string;
  input: string;
  clear: string;
  /** The notice that stands in for the results when their code could not load. */
  unavailable: string;
  notice: string;
};

/**
 * The look of the home search field. Passed as props for the reason its words
 * are: a class name the server writes into the HTML is not in any script.
 */
export const HOME_SEARCH_LOOK: HomeSearchLook = {
  // A dark pill with the search button as a white disc on its right, in both themes.
  box: 'group relative flex h-14 items-center gap-3 rounded-full bg-[#2d343f] pr-1.5 pl-6 text-white shadow-raise ring-1 ring-white/10 transition-[background-color,box-shadow] duration-(--motion-quick) hover:bg-[#343c48] focus-within:bg-[#262d37] focus-within:ring-2 focus-within:ring-accent sm:h-16',
  input:
    'h-full min-w-0 flex-1 bg-transparent text-base text-white placeholder:text-white/55 focus-visible:outline-none sm:text-lg',
  clear:
    'flex size-9 shrink-0 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white [&>svg]:size-4',
  unavailable:
    'absolute inset-x-0 top-full z-20 mt-3 rounded-xl border border-line-strong bg-surface text-left shadow-pop',
  notice: 'px-4 py-6 text-center text-sm text-danger',
};

/** The field's leading icon sits in this, so the field itself carries no class for it. */
export const HOME_SEARCH_ICON_CLASS =
  'order-last flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[#2d343f] shadow-lift transition-transform duration-(--motion-short) ease-(--motion-enter) group-hover:scale-105 group-focus-within:scale-110 group-focus-within:shadow-pop motion-reduce:transition-none sm:size-12 [&>svg]:size-5';
