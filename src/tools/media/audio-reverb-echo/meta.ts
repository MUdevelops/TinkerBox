import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'audio-reverb-echo',
  category: 'media',
  title: 'Reverb and Echo',
  description:
    'Add room reverb or echo to audio. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Add room reverb or echo to audio. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the effect field before creating the result. Mix an echo with the original signal or choose a simulated room. Delay applies to the echo and the result is stereo WAV.',
  keywords: ['audio reverb echo', 'effect tool', 'media utilities', 'audio-reverb-echo online'],
  related: ['media/audio-trimmer', 'media/ringtone-maker'],
  howItWorks: [
    'Choose a local file and review the effect field before creating the result.',
    'Mix an echo with the original signal or choose a simulated room. Delay applies to the echo and the result is stereo WAV.',
  ],
  faq: [
    {
      q: 'How do I use Reverb and Echo?',
      a: 'Choose a local file and review the effect field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
