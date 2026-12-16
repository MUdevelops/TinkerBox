import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'tar-archive-browser',
  category: 'files',
  title: 'TAR and TGZ Archive Browser',
  description:
    'List and extract tar, tar.gz and tgz. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'List and extract tar, tar.gz and tgz. Work directly in your browser without uploading your files or creating an account.\n\nChoose a local file and review the name contains (optional) field before creating the result. Use a partial path to filter regular files. The matching entries are saved together in a ZIP archive.',
  keywords: [
    'tar archive browser',
    'name contains (optional) tool',
    'files utilities',
    'tar-archive-browser online',
  ],
  related: ['files/zip-maker', 'files/zip-extractor'],
  howItWorks: [
    'Choose a local file and review the name contains (optional) field before creating the result.',
    'Use a partial path to filter regular files. The matching entries are saved together in a ZIP archive.',
  ],
  faq: [
    {
      q: 'How do I use TAR and TGZ Archive Browser?',
      a: 'Choose a local file and review the name contains (optional) field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
