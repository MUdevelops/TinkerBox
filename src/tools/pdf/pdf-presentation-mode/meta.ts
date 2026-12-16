import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'pdf-presentation-mode',
  category: 'pdf',
  title: 'PDF Presentation Mode',
  description:
    'Full-screen slides with keyboard navigation and laser pointer. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Full-screen slides with keyboard navigation and laser pointer. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the first page field before creating the result. Use the arrow keys to move between slides. Enter full screen and move the pointer over the page to highlight a detail.',
  keywords: [
    'pdf presentation mode',
    'first page tool',
    'pdf utilities',
    'pdf-presentation-mode online',
  ],
  related: ['pdf/pdf-viewer', 'pdf/ocr-pdf'],
  howItWorks: [
    'Choose a local file and review the first page field before creating the result.',
    'Use the arrow keys to move between slides. Enter full screen and move the pointer over the page to highlight a detail.',
  ],
  faq: [
    {
      q: 'How do I use PDF Presentation Mode?',
      a: 'Choose a local file and review the first page field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
