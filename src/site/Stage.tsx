import Image from 'next/image';

/**
 * The hero's artwork: one still picture, framed and lit. Nothing in it moves, loads a video,
 * or waits on a timer, so the first screen is stable and the page's weight stays small.
 */
export function Stage() {
  return (
    <div className="heroart">
      <div aria-hidden="true" className="heroart-glow" />
      <Image priority src="/assets/hero/hero-main.webp" alt="" width={1400} height={788} />
    </div>
  );
}
