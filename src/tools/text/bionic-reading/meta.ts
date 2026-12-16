import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'bionic-reading',
  category: 'text',
  title: 'Bionic Reading Converter',
  description:
    'Bold the start of each word for faster reading. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Bold the start of each word for faster reading. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the text field before creating the result. The first half of each word receives extra emphasis. Copy the Markdown version or print the formatted preview.',
  keywords: ['bionic reading', 'text tool', 'text utilities', 'bionic-reading online'],
  related: ['text/case-converter', 'text/text-cleaner'],
  howItWorks: [
    'Enter your own values and review the text field before creating the result.',
    'The first half of each word receives extra emphasis. Copy the Markdown version or print the formatted preview.',
  ],
  faq: [
    {
      q: 'How do I use Bionic Reading Converter?',
      a: 'Enter your own values and review the text field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
