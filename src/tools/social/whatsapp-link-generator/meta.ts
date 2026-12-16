import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'whatsapp-link-generator',
  category: 'social',
  title: 'WhatsApp Link Generator',
  description:
    'wa.me link with a ready message and QR code. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'wa.me link with a ready message and QR code. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the international phone field before creating the result. Use a phone number with country code. Review the link before sharing because it includes the number and message.',
  keywords: [
    'whatsapp link generator',
    'international phone tool',
    'social utilities',
    'whatsapp-link-generator online',
  ],
  related: ['social/qr-code-generator', 'social/link-in-bio-builder'],
  howItWorks: [
    'Enter your own values and review the international phone field before creating the result.',
    'Use a phone number with country code. Review the link before sharing because it includes the number and message.',
  ],
  faq: [
    {
      q: 'How do I use WhatsApp Link Generator?',
      a: 'Enter your own values and review the international phone field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
