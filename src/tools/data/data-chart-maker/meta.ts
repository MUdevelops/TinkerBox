import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'data-chart-maker',
  category: 'data',
  title: 'Data Chart Maker',
  description:
    'CSV to bar, line, pie, scatter and histogram charts, PNG or SVG. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'CSV to bar, line, pie, scatter and histogram charts, PNG or SVG. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the chart field before creating the result. Use a header row followed by two columns. Scatter plots need numbers on both axes and pie charts need positive totals.',
  keywords: ['data chart maker', 'chart tool', 'data utilities', 'data-chart-maker online'],
  related: ['data/statistics-calculator', 'data/average-calculator'],
  howItWorks: [
    'Enter your own values and review the chart field before creating the result.',
    'Use a header row followed by two columns. Scatter plots need numbers on both axes and pie charts need positive totals.',
  ],
  faq: [
    {
      q: 'How do I use Data Chart Maker?',
      a: 'Enter your own values and review the chart field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
