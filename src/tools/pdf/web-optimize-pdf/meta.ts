import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'web-optimize-pdf',
  category: 'pdf',
  title: 'Web-Optimize PDF',
  description:
    'Linearize a PDF so it opens at once online (qpdf is already bundled). Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Linearize a PDF so it opens at once online (qpdf is already bundled). Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the pdf password (optional) field before creating the result. Linearization puts the first page and its resources near the start of the file. Your server must support byte ranges.',
  keywords: [
    'web optimize pdf',
    'pdf password (optional) tool',
    'pdf utilities',
    'web-optimize-pdf online',
  ],
  related: ['pdf/compress-pdf', 'pdf/compress-pdf-to-size'],
  howItWorks: [
    'Choose a local file and review the pdf password (optional) field before creating the result.',
    'Linearization puts the first page and its resources near the start of the file. Your server must support byte ranges.',
  ],
  faq: [
    {
      q: 'How do I use Web-Optimize PDF?',
      a: 'Choose a local file and review the pdf password (optional) field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
