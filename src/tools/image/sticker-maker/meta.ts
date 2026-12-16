import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'sticker-maker',
  category: 'image',
  title: 'Sticker Maker',
  description:
    'Cut-out with a white outline and soft shadow, PNG or WebP. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Cut-out with a white outline and soft shadow, PNG or WebP. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the outline px field before creating the result. Start with a transparent PNG or remove near-white pixels. Increase the outline for a thicker sticker border.',
  keywords: ['sticker maker', 'outline px tool', 'image utilities', 'sticker-maker online'],
  related: ['image/remove-watermark-from-image', 'image/image-redactor'],
  howItWorks: [
    'Choose a local file and review the outline px field before creating the result.',
    'Start with a transparent PNG or remove near-white pixels. Increase the outline for a thicker sticker border.',
  ],
  faq: [
    {
      q: 'How do I use Sticker Maker?',
      a: 'Choose a local file and review the outline px field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
