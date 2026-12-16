import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'html-css-js-playground',
  category: 'code',
  title: 'HTML, CSS and JS Playground',
  description:
    'Write code and see it run in a locked-down sandbox. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Write code and see it run in a locked-down sandbox. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the html field before creating the result. Each run creates a fresh sandboxed frame. External libraries and remote styles are blocked by the preview policy.',
  keywords: [
    'html css js playground',
    'html tool',
    'code utilities',
    'html-css-js-playground online',
  ],
  related: ['code/dockerfile-linter', 'code/json-formatter'],
  howItWorks: [
    'Enter your own values and review the html field before creating the result.',
    'Each run creates a fresh sandboxed frame. External libraries and remote styles are blocked by the preview policy.',
  ],
  faq: [
    {
      q: 'How do I use HTML, CSS and JS Playground?',
      a: 'Enter your own values and review the html field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
  flags: { sandbox: true },
});
