import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'css-3d-transform-playground',
  category: 'design',
  title: 'CSS 3D Transform Playground',
  description:
    'Rotate, translate and perspective with live CSS. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Rotate, translate and perspective with live CSS. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the label field before creating the result. Change the angles in degrees and distances in pixels. Apply the values to preview the transform and copy the CSS declaration.',
  keywords: [
    'css 3d transform playground',
    'label tool',
    'design utilities',
    'css-3d-transform-playground online',
  ],
  related: ['design/box-shadow-generator', 'design/text-shadow-generator'],
  howItWorks: [
    'Enter your own values and review the label field before creating the result.',
    'Change the angles in degrees and distances in pixels. Apply the values to preview the transform and copy the CSS declaration.',
  ],
  faq: [
    {
      q: 'How do I use CSS 3D Transform Playground?',
      a: 'Enter your own values and review the label field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
