import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'video-to-vertical',
  category: 'media',
  title: 'Video to Vertical 9:16',
  description:
    'Reframe with a blurred or colored fill for Reels and Shorts. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Reframe with a blurred or colored fill for Reels and Shorts. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the fill field before creating the result. The entire frame fits inside a 720 × 1280 canvas. Choose a solid color or a blurred copy of the video behind it.',
  keywords: ['video to vertical', 'fill tool', 'media utilities', 'video-to-vertical online'],
  related: ['media/add-audio-to-video', 'media/trim-video'],
  howItWorks: [
    'Choose a local file and review the fill field before creating the result.',
    'The entire frame fits inside a 720 \u00d7 1280 canvas. Choose a solid color or a blurred copy of the video behind it.',
  ],
  faq: [
    {
      q: 'How do I use Video to Vertical 9:16?',
      a: 'Choose a local file and review the fill field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
