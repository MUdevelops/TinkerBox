import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'javascript-playground',
  category: 'code',
  title: 'JavaScript Playground',
  description:
    'Run JavaScript with a console and no network access. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Run JavaScript with a console and no network access. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the javascript field before creating the result. Use console.log to display values. The preview executes in an isolated frame, so avoid long or unbounded loops.',
  keywords: [
    'javascript playground',
    'javascript tool',
    'code utilities',
    'javascript-playground online',
  ],
  related: ['code/html-css-js-playground', 'code/dockerfile-linter'],
  howItWorks: [
    'Enter your own values and review the javascript field before creating the result.',
    'Use console.log to display values. The preview executes in an isolated frame, so avoid long or unbounded loops.',
  ],
  faq: [
    {
      q: 'How do I use JavaScript Playground?',
      a: 'Enter your own values and review the javascript field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
  flags: { sandbox: true },
});
