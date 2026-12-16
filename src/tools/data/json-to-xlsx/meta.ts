import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'json-to-xlsx',
  category: 'data',
  title: 'JSON to XLSX',
  description:
    'JSON arrays to an Excel workbook. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'JSON arrays to an Excel workbook. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the json array field before creating the result. Use an array of flat objects with consistent keys. The first sheet contains the combined keys as column headings.',
  keywords: ['json to xlsx', 'json array tool', 'data utilities', 'json-to-xlsx online'],
  related: ['data/csv-json-converter', 'data/csv-to-xlsx'],
  howItWorks: [
    'Enter your own values and review the json array field before creating the result.',
    'Use an array of flat objects with consistent keys. The first sheet contains the combined keys as column headings.',
  ],
  faq: [
    {
      q: 'How do I use JSON to XLSX?',
      a: 'Enter your own values and review the json array field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
