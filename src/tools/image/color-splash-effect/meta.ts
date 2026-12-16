import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'color-splash-effect',
  category: 'image',
  title: 'Color Splash Effect',
  description:
    'Keep one color, turn the rest grayscale. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Keep one color, turn the rest grayscale. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the color field before creating the result. Pick a target color and increase the tolerance to preserve more neighboring shades. Other pixels become grayscale.',
  keywords: ['color splash effect', 'color tool', 'image utilities', 'color-splash-effect online'],
  related: ['image/remove-solid-background', 'image/add-background-to-image'],
  howItWorks: [
    'Choose a local file and review the color field before creating the result.',
    'Pick a target color and increase the tolerance to preserve more neighboring shades. Other pixels become grayscale.',
  ],
  faq: [
    {
      q: 'How do I use Color Splash Effect?',
      a: 'Choose a local file and review the color field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
