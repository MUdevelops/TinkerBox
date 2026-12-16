import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'okr-planner',
  category: 'business',
  title: 'OKR Planner',
  description:
    'Objectives and key results with progress tracking. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Objectives and key results with progress tracking. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the objective field before creating the result. Enter one result per row with its name, current value and positive target. Overall progress averages the capped percentages.',
  keywords: ['okr planner', 'objective tool', 'business utilities', 'okr-planner online'],
  related: ['business/salary-converter', 'business/freelance-rate-calculator'],
  howItWorks: [
    'Enter your own values and review the objective field before creating the result.',
    'Enter one result per row with its name, current value and positive target. Overall progress averages the capped percentages.',
  ],
  faq: [
    {
      q: 'How do I use OKR Planner?',
      a: 'Enter your own values and review the objective field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
