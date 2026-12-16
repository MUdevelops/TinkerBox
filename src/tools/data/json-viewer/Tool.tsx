'use client';
import { LocalStudio, type Job } from '@/ui/LocalStudio';
import { fields } from './strings';
import { prepare } from './logic';
import { Tree } from '@/ui/studio';
const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  return { view: <Tree value={JSON.parse(a)} query={b} /> };
};
export default function Tool() {
  return <LocalStudio fields={fields} job={run} name="json-viewer.txt" />;
}
