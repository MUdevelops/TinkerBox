import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'security-txt-generator',
  category: 'security',
  title: 'Security.txt Generator',
  description:
    'Build a valid /.well-known/security.txt. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Build a valid /.well-known/security.txt. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the contact email field before creating the result. Publish the downloaded file under the well-known directory over HTTPS. Renew the contact details before the expiry date.',
  keywords: [
    'security txt generator',
    'contact email tool',
    'security utilities',
    'security-txt-generator online',
  ],
  related: ['security/exif-remover', 'security/exif-viewer'],
  howItWorks: [
    'Enter your own values and review the contact email field before creating the result.',
    'Publish the downloaded file under the well-known directory over HTTPS. Renew the contact details before the expiry date.',
  ],
  faq: [
    {
      q: 'How do I use Security.txt Generator?',
      a: 'Enter your own values and review the contact email field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
