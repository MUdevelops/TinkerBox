'use client';
import { LocalStudio } from '@/ui/LocalStudio';
import { fields } from './strings';
import { run } from './action';
export default function Tool() {
  return (
    <LocalStudio
      fields={fields}
      job={run}
      name="sqlite-viewer.json"
      accept=".sqlite,.sqlite3,.db"
    />
  );
}
