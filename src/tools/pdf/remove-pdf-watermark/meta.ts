import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'remove-pdf-watermark',
  category: 'pdf',
  title: 'Remove PDF Watermark',
  description:
    'Remove removable PDF stamp or watermark annotations while retaining the original page artwork. Process the input locally in your browser.',
  intro:
    'Remove removable PDF stamp or watermark annotations while retaining the original page artwork. Process the input locally in your browser.\n\nChoose a local file and review the annotation type field before creating the result. Choose Stamp or Watermark to remove only that annotation subtype. Flattened graphics are part of the page and remain unchanged.',
  keywords: [
    'remove pdf watermark',
    'annotation type tool',
    'pdf utilities',
    'remove-pdf-watermark online',
  ],
  related: ['pdf/pdf-editor', 'pdf/sign-pdf'],
  howItWorks: [
    'Choose a local file and review the annotation type field before creating the result.',
    'Choose Stamp or Watermark to remove only that annotation subtype. Flattened graphics are part of the page and remain unchanged.',
  ],
  faq: [
    {
      q: 'How do I use Remove PDF Watermark?',
      a: 'Choose a local file and review the annotation type field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
