import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'tailwind-shade-generator',
  category: 'design',
  title: 'Tailwind Shade Generator',
  description:
    '50 to 950 scale from one brand color. Work directly in your browser without uploading your files or creating an account.',
  intro:
    '50 to 950 scale from one brand color. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the seed field before creating the result. The seed sits at 500. Lighter steps mix toward white and darker steps toward black in RGB space.',
  keywords: [
    'tailwind shade generator',
    'seed tool',
    'design utilities',
    'tailwind-shade-generator online',
  ],
  related: ['design/color-converter', 'design/palette-generator'],
  howItWorks: [
    'Enter your own values and review the seed field before creating the result.',
    'The seed sits at 500. Lighter steps mix toward white and darker steps toward black in RGB space.',
  ],
  faq: [
    {
      q: 'How do I use Tailwind Shade Generator?',
      a: 'Enter your own values and review the seed field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
