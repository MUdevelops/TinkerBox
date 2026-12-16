'use client';
import { LocalStudio } from '@/ui/LocalStudio';
import { fields } from './strings';
import { run } from './action';
export default function Tool() {
  return (
    <LocalStudio
      fields={fields}
      job={run}
      name="add-audio-to-video.webm"
      accept="video/*,audio/*"
      multiple
    />
  );
}
