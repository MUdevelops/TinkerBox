'use client';
import { LocalStudio } from '@/ui/LocalStudio';
import { fields } from './strings';
import { run } from './action';
export default function Tool() {
  return <LocalStudio fields={fields} job={run} name="epub-viewer.txt" accept=".epub" />;
}
