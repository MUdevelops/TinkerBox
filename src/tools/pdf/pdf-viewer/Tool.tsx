'use client';
import { LocalStudio, type Job } from '@/ui/LocalStudio';
import { fields } from './strings';
import { prepare } from './logic';
import { Reader } from '@/ui/studio';
const run: Job = async (values, files) => {
  const v = prepare(values);
  const a = v[0]!;
  const file = files[0]!;
  return { view: <Reader file={file} query={a} slides={false} /> };
};
export default function Tool() {
  return <LocalStudio fields={fields} job={run} name="pdf-viewer.txt" accept=".pdf" />;
}
