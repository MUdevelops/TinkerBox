import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'epub-viewer',
  category: 'files',
  title: 'EPUB Viewer',
  description:
    'Read an EPUB with chapters and search. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Read an EPUB with chapters and search. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the find in chapters field before creating the result. Chapters are read as text in filename order. Search filters complete chapters and protected books cannot be opened.',
  keywords: ['epub viewer', 'find in chapters tool', 'files utilities', 'epub-viewer online'],
  related: ['files/sqlite-viewer', 'files/docx-viewer'],
  howItWorks: [
    'Choose a local file and review the find in chapters field before creating the result.',
    'Chapters are read as text in filename order. Search filters complete chapters and protected books cannot be opened.',
  ],
  faq: [
    {
      q: 'How do I use EPUB Viewer?',
      a: 'Choose a local file and review the find in chapters field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
