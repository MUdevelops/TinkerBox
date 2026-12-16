import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'heart-rate-zones',
  category: 'calc',
  title: 'Heart Rate Zones',
  description:
    'Training zones from age and resting heart rate. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Training zones from age and resting heart rate. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the age field before creating the result. Training bands use resting pulse and an estimated maximum of 220 minus age. Individual heart rates can differ.',
  keywords: ['heart rate zones', 'age tool', 'calc utilities', 'heart-rate-zones online'],
  related: ['calc/bmi-calculator', 'calc/calorie-calculator'],
  howItWorks: [
    'Enter your own values and review the age field before creating the result.',
    'Training bands use resting pulse and an estimated maximum of 220 minus age. Individual heart rates can differ.',
  ],
  faq: [
    {
      q: 'How do I use Heart Rate Zones?',
      a: 'Enter your own values and review the age field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
