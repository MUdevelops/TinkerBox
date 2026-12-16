import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'data-masker',
  category: 'data',
  title: 'Data Masker',
  description:
    'Mask or fake chosen columns before sharing a dataset. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Mask or fake chosen columns before sharing a dataset. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the csv field before creating the result. List exact column names separated by commas. Inspect free-text columns separately for information that still identifies someone.',
  keywords: ['data masker', 'csv tool', 'data utilities', 'data-masker online'],
  related: ['data/csv-to-html-table', 'data/csv-cleaner'],
  howItWorks: [
    'Enter your own values and review the csv field before creating the result.',
    'List exact column names separated by commas. Inspect free-text columns separately for information that still identifies someone.',
  ],
  faq: [
    {
      q: 'How do I use Data Masker?',
      a: 'Enter your own values and review the csv field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
