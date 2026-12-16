'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

/**
 * The header's Support menu: one button that opens a short panel of links. A disclosure, not an
 * ARIA menu: every entry is an ordinary link, so Tab moves through them. Closes on Escape (focus
 * goes back to the button), on a press outside, and when a link is followed. Its words, icons and
 * links are made by the server component that places it, so the strings table stays out of the
 * script every page loads.
 */
export function SponsorMenu({
  label,
  menuLabel,
  icon,
  chevron,
  children,
}: {
  label: string;
  menuLabel: string;
  icon: ReactNode;
  chevron: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={root} className="relative mx-1 md:mx-1.5">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={menuLabel}
        onClick={() => setOpen((was) => !was)}
        className="flex h-9 shrink-0 press items-center justify-center gap-1.5 rounded-md border border-danger/30 bg-danger-soft px-2.5 text-[13px] font-medium text-danger hover:border-danger/60 md:h-8"
      >
        <span className="flex [&>svg]:size-4">{icon}</span>
        <span className="max-md:hidden">{label}</span>
        <span className="flex max-md:hidden [&>svg]:size-3.5">{chevron}</span>
      </button>
      <div
        id={panelId}
        hidden={!open}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest('a')) setOpen(false);
        }}
        className="absolute top-full right-0 z-40 mt-2 w-64 rounded-xl border border-line-strong bg-surface p-1.5 shadow-lift"
      >
        {children}
      </div>
    </div>
  );
}
