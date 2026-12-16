import { categories } from '@/content/categories';
import { siteConfig } from '@/site.config';
import { CategoryNav } from './CategoryNav';
import { CategoryGlyph } from './CategoryIcon';
import { OpenFileButton } from './FileEntry';
import {
  ChevronDown,
  GitHubMark,
  Heart,
  History,
  Mail,
  Moon,
  RotateCw,
  Star,
  Sun,
  User,
  WifiOff,
} from './icons';
import { Link } from './Link';
import { Logo } from './Logo';
import { OfflineStatus } from './OfflineStatus';
import { SponsorMenu } from './SponsorMenu';
import { ThemeToggle } from './ThemeControls';
import { s } from '@/strings/site/header';
import { s as offline } from '@/strings/site/offline-status';

const NAV_LINK =
  'flex h-9 items-center gap-1.5 rounded-md px-2.5 text-[13px] font-medium text-ink-soft press hover:bg-sunken hover:text-ink';

const MENU_ITEM =
  'flex items-start gap-3 rounded-lg p-2.5 text-sm text-ink press hover:bg-sunken [&>span>svg]:mt-0.5 [&>span>svg]:size-[1.125rem]';
const MENU_NOTE = 'block text-xs text-ink-soft';

export function SiteHeader() {
  return (
    <>
      {/* Named so that it holds still while a page cross-fades beneath it. */}
      <header
        style={{ viewTransitionName: 'site-header' }}
        className="sticky top-0 z-30 border-b border-line bg-canvas/85 backdrop-blur-md"
      >
        <div className="mx-auto flex h-14 max-w-[84rem] items-center gap-3 px-3 max-[20rem]:gap-2 sm:px-5">
          <Link
            href="/"
            aria-label={s.home(siteConfig.name)}
            className="mr-1 flex shrink-0 items-center rounded-md py-1 pr-1"
          >
            <Logo />
          </Link>
          <div className="min-w-0 flex-1" />
          <nav aria-label={s.yourTools} className="flex shrink-0 items-center">
            <OpenFileButton />
            <Link href="/favorites/" className={NAV_LINK}>
              <Star aria-hidden="true" className="size-4" />
              <span className="max-md:sr-only">{s.favorites}</span>
            </Link>
            <Link href="/recent/" className={NAV_LINK}>
              <History aria-hidden="true" className="size-4" />
              <span className="max-md:sr-only">{s.recent}</span>
            </Link>
            <SponsorMenu
              label={s.support}
              menuLabel={s.supportMenu}
              icon={<Heart aria-hidden="true" />}
              chevron={<ChevronDown aria-hidden="true" />}
            >
              <a href={`mailto:${siteConfig.sponsorEmail}`} className={MENU_ITEM}>
                <span className="flex shrink-0 text-danger">
                  <Mail aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-medium">{s.sponsorByEmail}</span>
                  <span className={`${MENU_NOTE} break-all`}>{siteConfig.sponsorEmail}</span>
                </span>
              </a>
              <Link href="/about/#founder" className={MENU_ITEM}>
                <span className="flex shrink-0 text-accent-text">
                  <User aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-medium">{s.meetFounder}</span>
                  <span className={MENU_NOTE}>{s.meetFounderNote}</span>
                </span>
              </Link>
              {siteConfig.repoUrl ? (
                <a
                  href={siteConfig.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.starTitle(siteConfig.name)}
                  className={MENU_ITEM}
                >
                  <span className="flex shrink-0">
                    <GitHubMark className="size-[1.125rem]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium">{s.starOnGitHub}</span>
                    <span className={MENU_NOTE}>{s.starNote}</span>
                  </span>
                </a>
              ) : null}
            </SponsorMenu>
            <ThemeToggle
              sun={<Sun aria-hidden="true" />}
              moon={<Moon aria-hidden="true" />}
              label={s.switchBetweenLightAndDark}
              title={s.switchTheme}
            />
          </nav>
        </div>
        <OfflineStatus
          staleText={<span>{offline.aNewerVersionOf}</span>}
          reloadLabel={
            <>
              <RotateCw aria-hidden="true" />
              <span>{offline.reloadToUpdate}</span>
            </>
          }
          offlineNotice={
            <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 border-t border-line bg-warn-soft px-4 py-1.5 text-[13px] text-ink">
              <span className="flex shrink-0 [&>svg]:size-3.5">
                <WifiOff aria-hidden="true" />
              </span>
              <span>{offline.youAreOfflinePages}</span>
              <Link
                href="/offline/"
                className="font-medium text-accent-text underline underline-offset-2"
              >
                {offline.seeWhatIsSaved}
              </Link>
            </p>
          }
        />
      </header>
      <CategoryNav
        label={s.categories}
        items={categories.map((category) => ({
          id: category.id,
          label: category.short,
          hue: category.hue,
          icon: <CategoryGlyph id={category.id} />,
        }))}
      />
    </>
  );
}
