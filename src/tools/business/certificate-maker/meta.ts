import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'certificate-maker',
  category: 'business',
  title: 'Certificate Maker',
  description:
    'Printable certificates with your names and dates. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Printable certificates with your names and dates. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the award field before creating the result. Enter a name, accomplishment and date. Choose landscape orientation in print preview for a wider certificate.',
  keywords: ['certificate maker', 'award tool', 'business utilities', 'certificate-maker online'],
  related: ['business/cover-letter-generator', 'business/resume-builder'],
  howItWorks: [
    'Enter your own values and review the award field before creating the result.',
    'Enter a name, accomplishment and date. Choose landscape orientation in print preview for a wider certificate.',
  ],
  faq: [
    {
      q: 'How do I use Certificate Maker?',
      a: 'Enter your own values and review the award field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
