import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'add-audio-to-video',
  category: 'media',
  title: 'Add Audio to Video',
  description:
    'Lay a music or voice track over a video. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Lay a music or voice track over a video. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the music volume % field before creating the result. Select a video and an audio file together. Recording runs in real time and finishes when the video ends.',
  keywords: [
    'add audio to video',
    'music volume % tool',
    'media utilities',
    'add-audio-to-video online',
  ],
  related: ['media/trim-video', 'media/video-merger'],
  howItWorks: [
    'Choose a local file and review the music volume % field before creating the result.',
    'Select a video and an audio file together. Recording runs in real time and finishes when the video ends.',
  ],
  faq: [
    {
      q: 'How do I use Add Audio to Video?',
      a: 'Choose a local file and review the music volume % field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
