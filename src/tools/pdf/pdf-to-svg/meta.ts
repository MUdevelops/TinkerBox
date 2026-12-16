import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'pdf-to-svg',
  category: 'pdf',
  title: 'PDF to SVG',
  description:
    'Save a PDF page as an SVG containing an embedded, high-resolution image. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Save a PDF page as an SVG containing an embedded, high-resolution image. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the page field before creating the result. The SVG wraps a rendered page image at twice the page dimensions. Paths and text are not editable vectors.',
  keywords: ['pdf to svg', 'page tool', 'pdf utilities', 'pdf-to-svg online'],
  related: ['pdf/pdf-to-docx', 'pdf/docx-to-pdf'],
  howItWorks: [
    'Choose a local file and review the page field before creating the result.',
    'The SVG wraps a rendered page image at twice the page dimensions. Paths and text are not editable vectors.',
  ],
  faq: [
    {
      q: 'How do I use PDF to SVG?',
      a: 'Choose a local file and review the page field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
