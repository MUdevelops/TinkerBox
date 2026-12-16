import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'spin-the-wheel',
  category: 'calc',
  title: 'Spin the Wheel',
  description:
    'Fair random picker wheel with your own entries. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Fair random picker wheel with your own entries. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the choices field before creating the result. Each nonempty line gets one equal segment. Repeating an entry gives that choice more chances to win.',
  keywords: ['spin the wheel', 'choices tool', 'calc utilities', 'spin-the-wheel online'],
  related: ['calc/basic-calculator', 'calc/percentage-calculator'],
  howItWorks: [
    'Enter your own values and review the choices field before creating the result.',
    'Each nonempty line gets one equal segment. Repeating an entry gives that choice more chances to win.',
  ],
  faq: [
    {
      q: 'How do I use Spin the Wheel?',
      a: 'Enter your own values and review the choices field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
