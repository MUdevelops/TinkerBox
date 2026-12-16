'use client';
import { LocalStudio, type Job } from '@/ui/LocalStudio';
import { fields } from './strings';
import { prepare } from './logic';

const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  return {
    view: (
      <article>
        {a.split(/(\s+)/).map((t, i) => {
          const x = Array.from(t),
            n = Math.ceil(x.length / 2);
          return (
            <span key={i}>
              <b>{x.slice(0, n)}</b>
              {x.slice(n)}
            </span>
          );
        })}
      </article>
    ),
    text: a.replace(
      /\S+/gu,
      (x) => '**' + x.slice(0, Math.ceil(x.length / 2)) + '**' + x.slice(Math.ceil(x.length / 2)),
    ),
  };
};
export default function Tool() {
  return <LocalStudio fields={fields} job={run} name="bionic-reading.txt" />;
}
