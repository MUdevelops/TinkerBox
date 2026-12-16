'use client';
import { s as copy } from './strings';
import { LocalStudio, type Job } from '@/ui/LocalStudio';
import { fields } from './strings';
import { prepare } from './logic';

const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const c = v[2]!;
  const d = v[3]!;
  const e = v[4]!;
  const transform =
    'perspective(' +
    Math.max(1, +e) +
    'px) rotateX(' +
    b +
    'deg) rotateY(' +
    c +
    'deg) translateX(' +
    d +
    'px)';
  return {
    view: (
      <div
        style={{ transform, background: '#145cb0', color: 'white', padding: 48, borderRadius: 20 }}
      >
        {a}
      </div>
    ),
    text: copy.part0 + transform + ';',
  };
};
export default function Tool() {
  return <LocalStudio fields={fields} job={run} name="css-3d-transform-playground.txt" />;
}
