import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'image-upscaler',
  category: 'image',
  title: 'Image Upscaler',
  description:
    'Enlarge 2x or 4x with high-quality resampling and sharpening. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Enlarge 2x or 4x with high-quality resampling and sharpening. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the scale field before creating the result. Doubling both dimensions produces four times as many pixels. Choose 2× first and use light sharpening to avoid edge halos.',
  keywords: [
    'image upscaler',
    'upscale image file',
    'enhance resolution',
    'image utilities',
    'image-upscaler online',
  ],
  related: ['image/image-resizer', 'image/image-cropper'],
  howItWorks: [
    'Choose a local file and review the scale field before creating the result.',
    'Doubling both dimensions produces four times as many pixels. Choose 2\u00d7 first and use light sharpening to avoid edge halos.',
  ],
  faq: [
    {
      q: 'How do I use Image Upscaler?',
      a: 'Choose a local file and review the scale field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
