import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'cover-letter-generator',
  category: 'business',
  title: 'Cover Letter Generator',
  description:
    'Structured letter with editable sections, PDF. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Structured letter with editable sections, PDF. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the recipient field before creating the result. Use the experience field to describe one measurable result. Review the salutation and sign-off before printing.',
  keywords: [
    'cover letter generator',
    'recipient tool',
    'business utilities',
    'cover-letter-generator online',
  ],
  related: ['business/resume-builder', 'business/invoice-generator'],
  howItWorks: [
    'Enter your own values and review the recipient field before creating the result.',
    'Use the experience field to describe one measurable result. Review the salutation and sign-off before printing.',
  ],
  faq: [
    {
      q: 'How do I use Cover Letter Generator?',
      a: 'Enter your own values and review the recipient field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
