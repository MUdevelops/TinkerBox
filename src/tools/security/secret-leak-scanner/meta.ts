import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'secret-leak-scanner',
  category: 'security',
  title: 'Secret and API Key Leak Scanner',
  description:
    'Find keys and tokens in pasted code or configuration text. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Find keys and tokens in pasted code or configuration text. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the code or configuration field before creating the result. Only line numbers and possible matches are reported. A clean result cannot rule out every kind of credential.',
  keywords: [
    'secret leak scanner',
    'code or configuration tool',
    'security utilities',
    'secret-leak-scanner online',
  ],
  related: ['security/suspicious-url-analyzer', 'security/homoglyph-detector'],
  howItWorks: [
    'Enter your own values and review the code or configuration field before creating the result.',
    'Only line numbers and possible matches are reported. A clean result cannot rule out every kind of credential.',
  ],
  faq: [
    {
      q: 'How do I use Secret and API Key Leak Scanner?',
      a: 'Enter your own values and review the code or configuration field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
