import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'content-calendar',
  category: 'social',
  title: 'Content Calendar',
  description:
    'Plan posts by day and export to CSV or print. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Plan posts by day and export to CSV or print. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the start date field before creating the result. Each line becomes a post on a consecutive date. Use the CSV to rearrange the schedule in a spreadsheet.',
  keywords: ['content calendar', 'start date tool', 'social utilities', 'content-calendar online'],
  related: ['social/fancy-text-generator', 'social/fancy-to-plain-text'],
  howItWorks: [
    'Enter your own values and review the start date field before creating the result.',
    'Each line becomes a post on a consecutive date. Use the CSV to rearrange the schedule in a spreadsheet.',
  ],
  faq: [
    {
      q: 'How do I use Content Calendar?',
      a: 'Enter your own values and review the start date field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
