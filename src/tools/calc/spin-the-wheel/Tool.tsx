'use client';
import { LocalStudio, type Job } from '@/ui/LocalStudio';
import { fields } from './strings';
import { prepare } from './logic';
import { s as w } from './strings';
const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  const items = a
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean);
  if (!items.length || items.length > 200) throw Error(w.error);
  const n = items.length;
  let x = 0;
  do {
    x = crypto.getRandomValues(new Uint32Array(1))[0]!;
  } while (x >= 4294967296 - (4294967296 % n));
  const index = x % n;
  return {
    view: (
      <div className="picker">
        <div
          className="dial"
          style={{
            background:
              'conic-gradient(' +
              items
                .map(
                  (_, j) =>
                    'hsl(' +
                    j * 137 +
                    ' 65% 54%) ' +
                    (j * 360) / n +
                    'deg ' +
                    ((j + 1) * 360) / n +
                    'deg',
                )
                .join(',') +
              ')',
            transform: 'rotate(' + (1800 - ((index + 0.5) * 360) / n) + 'deg)',
          }}
        >
          {items.map((item, j) => (
            <span key={j} style={{ transform: 'rotate(' + (((j + 0.5) * 360) / n - 90) + 'deg)' }}>
              {item}
            </span>
          ))}
        </div>
      </div>
    ),
    text: items[index]!,
  };
};
export default function Tool() {
  return <LocalStudio fields={fields} job={run} name="spin-the-wheel.txt" />;
}
