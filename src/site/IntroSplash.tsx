'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

/** How long the intro plays once it starts, in ms. Keep in step with `.intro` in globals.css. */
const PLAY_MS = 4500;
/** The longest the first frame waits for its pictures before playing anyway. */
const LOAD_MS = 1800;
const SKIP_FADE_MS = 280;

const A = '/assets/intro';
/* Tool icons that fly out of the box: x and y in box widths from its centre, r is the spin. */
const TOOLS = [
  { n: 0, x: -0.62, y: -0.44, r: '-24deg' },
  { n: 1, x: 0.0, y: -0.7, r: '14deg' },
  { n: 2, x: 0.62, y: -0.44, r: '28deg' },
  { n: 3, x: -0.84, y: -0.06, r: '-16deg' },
  { n: 4, x: 0.84, y: -0.06, r: '20deg' },
  { n: 5, x: -0.5, y: 0.3, r: '-30deg' },
  { n: 6, x: 0.5, y: 0.3, r: '22deg' },
  { n: 7, x: 0.0, y: 0.5, r: '-10deg' },
] as const;
const SPARKS = [
  { src: 'spark-gold', left: '8%', top: '4%', delay: '1.3s' },
  { src: 'spark-cyan', left: '88%', top: '14%', delay: '1.7s' },
  { src: 'spark-purple', left: '2%', top: '66%', delay: '2.1s' },
  { src: 'spark-star', left: '94%', top: '62%', delay: '1.5s' },
  { src: 'spark-dust', left: '30%', top: '-8%', delay: '1.9s' },
  { src: 'spark-cross', left: '72%', top: '96%', delay: '2.3s' },
] as const;

/**
 * The opening animation, played on the home page once per browser session. The boot script in the
 * page head decides whether to play (`data-intro="play"` on <html>) before first paint, so no page
 * flashes first and nobody who has seen it sees it again. Everything is pictures and CSS: the
 * timing lives in `.intro` in globals.css. It waits for its pictures, then plays; Escape or the
 * Skip button ends it at once.
 */
export function IntroSplash({ skipLabel }: { skipLabel: string }) {
  const [done, setDone] = useState(false);
  const [go, setGo] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const skip = useRef<() => void>(() => undefined);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== 'play') {
      setDone(true);
      return;
    }
    let ended = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const end = (fade: boolean) => {
      if (ended) return;
      ended = true;
      if (fade) setSkipped(true);
      timers.push(
        setTimeout(
          () => {
            delete root.dataset.intro;
            setDone(true);
          },
          fade ? SKIP_FADE_MS : 0,
        ),
      );
    };
    const images = Array.from(document.querySelectorAll<HTMLImageElement>('.intro img'));
    const ready = Promise.all(images.map((image) => image.decode().catch(() => undefined)));
    const wait = new Promise<void>((resolve) => timers.push(setTimeout(resolve, LOAD_MS)));
    void Promise.race([ready, wait]).then(() => {
      if (ended) return;
      setGo(true);
      timers.push(setTimeout(() => end(false), PLAY_MS));
    });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') end(true);
    };
    window.addEventListener('keydown', onKey);
    skip.current = () => end(true);
    return () => {
      ended = true;
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  if (done) return null;

  return (
    <div className={`intro${go ? ' go' : ''}${skipped ? ' skipped' : ''}`}>
      <div aria-hidden="true" className="intro-scene">
        <img className="intro-stage" src={`${A}/stage.webp`} alt="" loading="eager" />
        <div className="intro-box">
          <img className="intro-burst" src={`${A}/burst.webp`} alt="" loading="eager" />
          <img className="intro-ring intro-ring-a" src={`${A}/ring-a.webp`} alt="" loading="eager" />
          <img className="intro-ring intro-ring-b" src={`${A}/ring-b.webp`} alt="" loading="eager" />
          <img className="intro-closed" src={`${A}/box-closed.webp`} alt="" loading="eager" />
          <img className="intro-open" src={`${A}/box-open.webp`} alt="" loading="eager" />
          <img className="intro-lid" src={`${A}/box-lid.webp`} alt="" loading="eager" />
          {TOOLS.map((tool) => (
            <img
              key={tool.n}
              className="intro-tool"
              src={`/assets/hero/object-${tool.n}.webp`}
              alt=""
              loading="eager"
              style={
                {
                  '--x': tool.x,
                  '--y': tool.y,
                  '--r': tool.r,
                  animationDelay: `${1.35 + tool.n * 0.03}s`,
                } as CSSProperties
              }
            />
          ))}
          <img className="intro-puff intro-puff-a" src={`${A}/puff-a.webp`} alt="" loading="eager" />
          <img className="intro-puff intro-puff-b" src={`${A}/puff-b.webp`} alt="" loading="eager" />
          <div className="intro-mascot">
            <img src={`${A}/mascot.webp`} alt="" loading="eager" />
          </div>
          {SPARKS.map((spark) => (
            <img
              key={spark.src}
              className="intro-spark"
              src={`${A}/${spark.src}.webp`}
              alt=""
              loading="eager"
              style={{ left: spark.left, top: spark.top, animationDelay: spark.delay }}
            />
          ))}
        </div>
        <div className="intro-word">
          <img src={`${A}/wordmark.webp`} alt="" loading="eager" />
          <span className="intro-shine" />
        </div>
      </div>
      <button type="button" className="intro-skip" onClick={() => skip.current()}>
        {skipLabel}
      </button>
    </div>
  );
}
