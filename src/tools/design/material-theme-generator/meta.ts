import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'material-theme-generator',
  category: 'design',
  title: 'Material 3 Theme Generator',
  description:
    'Explore a seed-based approximation of light and dark Material color roles. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Explore a seed-based approximation of light and dark Material color roles. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the seed field before creating the result. These approximate role colors are derived by blending the seed. Check contrast before using them in a production interface.',
  keywords: [
    'material theme generator',
    'seed tool',
    'design utilities',
    'material-theme-generator online',
  ],
  related: ['design/tailwind-shade-generator', 'design/color-converter'],
  howItWorks: [
    'Enter your own values and review the seed field before creating the result.',
    'These approximate role colors are derived by blending the seed. Check contrast before using them in a production interface.',
  ],
  faq: [
    {
      q: 'How do I use Material 3 Theme Generator?',
      a: 'Enter your own values and review the seed field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
