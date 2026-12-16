import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'logo-maker',
  category: 'design',
  title: 'Logo Maker',
  description:
    'Simple text and shape logos, SVG and PNG. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Simple text and shape logos, SVG and PNG. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the brand field before creating the result. Use a short name and a contrasting accent. The SVG retains editable text, while the PNG preserves the rendered appearance.',
  keywords: ['logo maker', 'brand tool', 'design utilities', 'logo-maker online'],
  related: ['design/svg-path-editor', 'design/svg-optimizer'],
  howItWorks: [
    'Enter your own values and review the brand field before creating the result.',
    'Use a short name and a contrasting accent. The SVG retains editable text, while the PNG preserves the rendered appearance.',
  ],
  faq: [
    {
      q: 'How do I use Logo Maker?',
      a: 'Enter your own values and review the brand field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
