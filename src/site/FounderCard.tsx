import Image from 'next/image';
import { siteConfig } from '@/site.config';
import { GitHubMark } from './icons';

const LINK =
  'press inline-flex h-9 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 text-[13px] font-medium text-ink no-underline shadow-lift hover:border-accent-line hover:bg-accent-soft';

const CONTACT_ROW = 'flex flex-wrap items-baseline gap-x-2 gap-y-0.5';

/** The founder and developer profile on the About page. */
export function FounderCard() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="mb-10 grid scroll-mt-32 gap-6 rounded-xl border border-line bg-surface p-5 shadow-lift sm:p-7 md:grid-cols-[15rem_1fr] md:gap-8"
    >
      <div className="mx-auto w-full max-w-[15rem] md:mx-0">
        <Image
          src="/assets/brand/founder-umar-jamal.webp"
          alt="Portrait of Muhammad Umar Jamal in a navy suit and glasses"
          width={640}
          height={640}
          priority
          className="aspect-square w-full rounded-lg border border-line object-cover"
        />
      </div>

      <div className="min-w-0">
        <p className="label-caps">CEO &amp; Founder</p>
        <h2
          id="founder-heading"
          className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
        >
          Muhammad Umar Jamal
        </h2>
        <p className="mt-1 text-[15px] font-medium text-accent-text">
          AI Application Engineer · Software Developer
        </p>

        <div className="mt-4 max-w-2xl space-y-3 text-[15px] leading-relaxed text-ink-soft">
          <p>
            Muhammad Umar Jamal founded NayaDaur Digital in Okara to give local businesses one
            dependable team for their brand, website and everyday software.
          </p>
          <p>
            As an AI Application Engineer, he turns ideas, APIs and automation into working
            applications, from intelligent assistants and document search to full-stack web and
            desktop software.
          </p>
          <p>
            He also runs MUdevelops, his developer brand and GitHub handle, where he publishes
            open-source projects and shares programming tutorials on YouTube.
          </p>
        </div>

        <blockquote className="mt-5 max-w-2xl border-l-2 border-accent-line pl-4 text-lg font-semibold tracking-tight text-ink">
          &ldquo;Don&rsquo;t just build models. Build applications around them.&rdquo;
        </blockquote>

        <ul className="mt-5 flex flex-wrap gap-2">
          <li>
            <a
              href="https://github.com/MUdevelops"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              <GitHubMark className="size-4 shrink-0" />
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://www.youtube.com/@MUdevelops"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              YouTube
            </a>
          </li>
          <li>
            <a
              href="https://m-umar-jamal.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Portfolio
            </a>
          </li>
        </ul>

        <dl className="mt-5 space-y-1.5 border-t border-line pt-4 text-[14px] text-ink-soft">
          <div className={CONTACT_ROW}>
            <dt className="label-caps w-28 shrink-0">Sponsor</dt>
            <dd>
              <a
                href={`mailto:${siteConfig.sponsorEmail}`}
                className="break-all font-medium text-accent-text underline underline-offset-3"
              >
                {siteConfig.sponsorEmail}
              </a>
            </dd>
          </div>
          <div className={CONTACT_ROW}>
            <dt className="label-caps w-28 shrink-0">Phone / WhatsApp</dt>
            <dd>
              <a
                href="https://wa.me/923219211464"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-text underline underline-offset-3"
              >
                0321-9211464
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
