'use client';
import { LocalStudio } from '@/ui/LocalStudio';
import { fields } from './strings';
import { run } from './logic';
export default function Tool() {
  return <LocalStudio fields={fields} job={run} name="download-time-calculator.txt" />;
}
