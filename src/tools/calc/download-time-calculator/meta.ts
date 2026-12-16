import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'download-time-calculator',
  category: 'calc',
  title: 'Download Time Calculator',
  description:
    'Time to transfer a file at a given speed. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Time to transfer a file at a given speed. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the file size field before creating the result. The estimate assumes a constant connection speed in megabits per second. GiB uses binary units while GB uses decimal units.',
  keywords: [
    'download time calculator',
    'file size tool',
    'calc utilities',
    'download-time-calculator online',
  ],
  related: ['calc/time-zone-converter', 'calc/world-clock'],
  howItWorks: [
    'Enter your own values and review the file size field before creating the result.',
    'The estimate assumes a constant connection speed in megabits per second. GiB uses binary units while GB uses decimal units.',
  ],
  faq: [
    {
      q: 'How do I use Download Time Calculator?',
      a: 'Enter your own values and review the file size field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
