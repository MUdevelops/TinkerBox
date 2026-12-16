'use client';
import { LocalStudio, type Job } from '@/ui/LocalStudio';
import { fields } from './strings';
import { prepare } from './logic';
import { Play } from '@/ui/studio';
const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  return { view: <Play html="" css="" js={a} /> };
};
export default function Tool() {
  return <LocalStudio fields={fields} job={run} name="javascript-playground.txt" />;
}
