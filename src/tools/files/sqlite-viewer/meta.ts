import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'sqlite-viewer',
  category: 'files',
  title: 'SQLite Viewer',
  description:
    'Browse tables and run read-only queries on a .db file. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Browse tables and run read-only queries on a .db file. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the read-only sql field before creating the result. Start with the table list and run one SELECT statement at a time. Queries stop after fifteen seconds or one thousand result rows.',
  keywords: ['sqlite viewer', 'read-only sql tool', 'files utilities', 'sqlite-viewer online'],
  related: ['files/docx-viewer', 'files/odt-viewer'],
  howItWorks: [
    'Choose a local file and review the read-only sql field before creating the result.',
    'Start with the table list and run one SELECT statement at a time. Queries stop after fifteen seconds or one thousand result rows.',
  ],
  faq: [
    {
      q: 'How do I use SQLite Viewer?',
      a: 'Choose a local file and review the read-only sql field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
