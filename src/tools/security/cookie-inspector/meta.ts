import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'cookie-inspector',
  category: 'security',
  title: 'Cookie Inspector',
  description:
    'Parse Cookie and Set-Cookie strings and flag risky flags. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Parse Cookie and Set-Cookie strings and flag risky flags. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the cookie headers field before creating the result. Paste one header per line. Request cookies carry name and value pairs but do not include server protection attributes.',
  keywords: [
    'cookie inspector',
    'cookie headers tool',
    'security utilities',
    'cookie-inspector online',
  ],
  related: ['security/secret-leak-scanner', 'security/suspicious-url-analyzer'],
  howItWorks: [
    'Enter your own values and review the cookie headers field before creating the result.',
    'Paste one header per line. Request cookies carry name and value pairs but do not include server protection attributes.',
  ],
  faq: [
    {
      q: 'How do I use Cookie Inspector?',
      a: 'Enter your own values and review the cookie headers field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
