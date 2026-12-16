import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'pdf-viewer',
  category: 'pdf',
  title: 'PDF Viewer',
  description:
    'Fast private reader with zoom, text search and page navigation. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Fast private reader with zoom, text search and page navigation. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the search text field before creating the result. Search indexes the selectable text layer. Choose a matching page number or use the zoom slider to inspect small print.',
  keywords: ['pdf viewer', 'search text tool', 'pdf utilities', 'pdf-viewer online'],
  related: ['pdf/ocr-pdf', 'pdf/search-multiple-pdfs'],
  howItWorks: [
    'Choose a local file and review the search text field before creating the result.',
    'Search indexes the selectable text layer. Choose a matching page number or use the zoom slider to inspect small print.',
  ],
  faq: [
    {
      q: 'How do I use PDF Viewer?',
      a: 'Choose a local file and review the search text field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
