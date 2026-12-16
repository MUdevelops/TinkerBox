import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'csv-to-html-table',
  category: 'data',
  title: 'CSV to HTML Table',
  description:
    'Clean, styled, copy-ready table markup. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Clean, styled, copy-ready table markup. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the csv field before creating the result. The first CSV row becomes the table header. Special characters are escaped so cell text cannot add markup.',
  keywords: ['csv to html table', 'csv tool', 'data utilities', 'csv-to-html-table online'],
  related: ['data/csv-cleaner', 'data/csv-sort-filter'],
  howItWorks: [
    'Enter your own values and review the csv field before creating the result.',
    'The first CSV row becomes the table header. Special characters are escaped so cell text cannot add markup.',
  ],
  faq: [
    {
      q: 'How do I use CSV to HTML Table?',
      a: 'Enter your own values and review the csv field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
