import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'htaccess-nginx-generator',
  category: 'code',
  title: 'Apache and Nginx Config Generator',
  description:
    'Redirects, caching, gzip and security headers. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Redirects, caching, gzip and security headers. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the server field before creating the result. Enter a source path and an absolute destination. Check the resulting snippet against your server configuration before use.',
  keywords: [
    'htaccess nginx generator',
    'server tool',
    'code utilities',
    'htaccess-nginx-generator online',
  ],
  related: ['code/url-parser', 'code/query-string-parser'],
  howItWorks: [
    'Enter your own values and review the server field before creating the result.',
    'Enter a source path and an absolute destination. Check the resulting snippet against your server configuration before use.',
  ],
  faq: [
    {
      q: 'How do I use Apache and Nginx Config Generator?',
      a: 'Enter your own values and review the server field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
