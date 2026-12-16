import Image from 'next/image';
import { siteConfig } from '@/site.config';
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image alt="" width={40} height={40} className={className} src="/assets/brand/logo-mark.webp" />
  );
}
export function Logo() {
  return (
    <span className="inline-flex items-center">
      <span className="sr-only">{siteConfig.name}</span>
      {(['light', 'dark'] as const).map((theme) => (
        <Image
          key={theme}
          alt=""
          width={155}
          height={46}
          src={`/assets/brand/logo-primary-${theme}.webp`}
          className={`h-10 w-auto max-w-[38vw] object-contain ${theme === 'light' ? 'dark:hidden' : 'hidden dark:block'}`}
        />
      ))}
    </span>
  );
}
