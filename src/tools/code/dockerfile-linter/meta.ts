import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'dockerfile-linter',
  category: 'code',
  title: 'Dockerfile Linter',
  description:
    'Check a Dockerfile against common best practices. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Check a Dockerfile against common best practices. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the dockerfile field before creating the result. The rules flag common patterns such as unpinned images and root execution. Multiline instructions may need manual review.',
  keywords: ['dockerfile linter', 'dockerfile tool', 'code utilities', 'dockerfile-linter online'],
  related: ['code/json-formatter', 'code/javascript-formatter'],
  howItWorks: [
    'Enter your own values and review the dockerfile field before creating the result.',
    'The rules flag common patterns such as unpinned images and root execution. Multiline instructions may need manual review.',
  ],
  faq: [
    {
      q: 'How do I use Dockerfile Linter?',
      a: 'Enter your own values and review the dockerfile field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
