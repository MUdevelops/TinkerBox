import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'resume-builder',
  category: 'business',
  title: 'Resume Builder',
  description:
    'Clean one-page resume from a form, saved as PDF. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Clean one-page resume from a form, saved as PDF. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the name field before creating the result. Keep each section concise and check print preview for page breaks. Choose Save as PDF in the print dialog.',
  keywords: ['resume builder', 'name tool', 'business utilities', 'resume-builder online'],
  related: ['business/invoice-generator', 'business/timesheet-to-invoice'],
  howItWorks: [
    'Enter your own values and review the name field before creating the result.',
    'Keep each section concise and check print preview for page breaks. Choose Save as PDF in the print dialog.',
  ],
  faq: [
    {
      q: 'How do I use Resume Builder?',
      a: 'Enter your own values and review the name field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
