import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'paint-tile-calculator',
  category: 'calc',
  title: 'Paint and Tile Calculator',
  description:
    'Amount of paint or tiles for a room. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Amount of paint or tiles for a room. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the length m field before creating the result. The estimate covers four rectangular walls and a square floor tile. Subtract openings separately if they are significant.',
  keywords: [
    'paint tile calculator',
    'length m tool',
    'calc utilities',
    'paint-tile-calculator online',
  ],
  related: ['calc/spin-the-wheel', 'calc/basic-calculator'],
  howItWorks: [
    'Enter your own values and review the length m field before creating the result.',
    'The estimate covers four rectangular walls and a square floor tile. Subtract openings separately if they are significant.',
  ],
  faq: [
    {
      q: 'How do I use Paint and Tile Calculator?',
      a: 'Enter your own values and review the length m field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
