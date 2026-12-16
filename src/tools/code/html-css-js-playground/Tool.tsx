'use client';
import { LocalStudio, type Job } from '@/ui/LocalStudio';
import { fields } from './strings';
import { prepare } from './logic';
import { Play } from '@/ui/studio';
const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const c = v[2]!;
  return { view: <Play html={a} css={b} js={c} /> };
};
export default function Tool() {
  return <LocalStudio fields={fields} job={run} name="html-css-js-playground.txt" />;
}
