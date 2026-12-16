import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'handwriting-generator',
  category: 'text',
  title: 'Handwriting Generator',
  description:
    'Text as handwriting on lined paper, PNG or PDF. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Text as handwriting on lined paper, PNG or PDF. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the text field before creating the result. The result uses the cursive font available on your device. Keep text within one page and print the PNG to save a PDF.',
  keywords: [
    'handwriting generator',
    'text tool',
    'text utilities',
    'handwriting-generator online',
  ],
  related: ['text/lorem-ipsum-generator', 'text/text-repeater'],
  howItWorks: [
    'Enter your own values and review the text field before creating the result.',
    'The result uses the cursive font available on your device. Keep text within one page and print the PNG to save a PDF.',
  ],
  faq: [
    {
      q: 'How do I use Handwriting Generator?',
      a: 'Enter your own values and review the text field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
