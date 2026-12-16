import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'instagram-grid-preview',
  category: 'social',
  title: 'Instagram Grid Preview',
  description:
    'See how a set of images looks on a profile grid. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'See how a set of images looks on a profile grid. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the order field before creating the result. Select several photos together. Each photo is cropped to a centered square in a three-column grid.',
  keywords: [
    'instagram grid preview',
    'order tool',
    'social utilities',
    'instagram-grid-preview online',
  ],
  related: ['social/social-image-maker', 'social/social-image-resizer'],
  howItWorks: [
    'Choose a local file and review the order field before creating the result.',
    'Select several photos together. Each photo is cropped to a centered square in a three-column grid.',
  ],
  faq: [
    {
      q: 'How do I use Instagram Grid Preview?',
      a: 'Choose a local file and review the order field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
