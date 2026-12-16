import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'pdf-screenshot',
  category: 'pdf',
  title: 'PDF Screenshot',
  description:
    'Capture a region of a page as a crisp PNG. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Capture a region of a page as a crisp PNG. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the page field before creating the result. Set the crop box as percentages of the selected page. A width of 50 captures half of the page at twice its normal resolution.',
  keywords: ['pdf screenshot', 'page tool', 'pdf utilities', 'pdf-screenshot online'],
  related: ['pdf/pdf-to-svg', 'pdf/pdf-to-docx'],
  howItWorks: [
    'Choose a local file and review the page field before creating the result.',
    'Set the crop box as percentages of the selected page. A width of 50 captures half of the page at twice its normal resolution.',
  ],
  faq: [
    {
      q: 'How do I use PDF Screenshot?',
      a: 'Choose a local file and review the page field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
