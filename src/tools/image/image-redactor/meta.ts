import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'image-redactor',
  category: 'image',
  title: 'Blur and Pixelate Redactor',
  description:
    'Hide faces, names and numbers inside a defined area. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Hide faces, names and numbers inside a defined area. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the left % field before creating the result. Select a rectangle with four percentages. Pixelation may leave details recognizable, so review the downloaded image closely.',
  keywords: ['image redactor', 'left % tool', 'image utilities', 'image-redactor online'],
  related: ['image/photo-editor', 'image/add-text-to-image'],
  howItWorks: [
    'Choose a local file and review the left % field before creating the result.',
    'Select a rectangle with four percentages. Pixelation may leave details recognizable, so review the downloaded image closely.',
  ],
  faq: [
    {
      q: 'How do I use Blur and Pixelate Redactor?',
      a: 'Choose a local file and review the left % field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
