import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'photo-editor',
  category: 'image',
  title: 'Photo Editor',
  description:
    'Trim edges, adjust brightness and contrast, apply a filter and add a caption. Process the input locally in your browser.',
  intro:
    'Trim edges, adjust brightness and contrast, apply a filter and add a caption. Process the input locally in your browser.\n\nChoose a local file and review the brightness % field before creating the result. Trim an equal percentage from each edge, adjust brightness and contrast, then add a single caption before downloading a PNG.',
  keywords: ['photo editor', 'brightness % tool', 'image utilities', 'photo-editor online'],
  related: ['image/add-text-to-image', 'image/image-watermark'],
  howItWorks: [
    'Choose a local file and review the brightness % field before creating the result.',
    'Trim an equal percentage from each edge, adjust brightness and contrast, then add a single caption before downloading a PNG.',
  ],
  faq: [
    {
      q: 'How do I use Photo Editor?',
      a: 'Choose a local file and review the brightness % field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
