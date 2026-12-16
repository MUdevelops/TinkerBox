import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'remove-watermark-from-image',
  category: 'image',
  title: 'Remove Watermark from Image',
  description:
    'Blend a rectangular region with its surrounding pixels to cover a small mark. Process the input locally in your browser.',
  intro:
    'Blend a rectangular region with its surrounding pixels to cover a small mark. Process the input locally in your browser.\n\nChoose a local file and review the left % field before creating the result. Choose an interior rectangle with clean pixels on all sides. The fill blends opposite edges and works best on simple backgrounds.',
  keywords: [
    'remove watermark from image',
    'left % tool',
    'image utilities',
    'remove-watermark-from-image online',
  ],
  related: ['image/image-redactor', 'image/photo-editor'],
  howItWorks: [
    'Choose a local file and review the left % field before creating the result.',
    'Choose an interior rectangle with clean pixels on all sides. The fill blends opposite edges and works best on simple backgrounds.',
  ],
  faq: [
    {
      q: 'How do I use Remove Watermark from Image?',
      a: 'Choose a local file and review the left % field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
