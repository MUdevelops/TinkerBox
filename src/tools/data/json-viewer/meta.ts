import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'json-viewer',
  category: 'data',
  title: 'JSON Viewer',
  description:
    'Collapsible tree view with search for large documents. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Collapsible tree view with search for large documents. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the json field before creating the result. Expand a key to inspect its children. A search term opens matching branches and filters the tree by key or value.',
  keywords: ['json viewer', 'json tool', 'data utilities', 'json-viewer online'],
  related: ['data/json-validator', 'data/json-minifier'],
  howItWorks: [
    'Enter your own values and review the json field before creating the result.',
    'Expand a key to inspect its children. A search term opens matching branches and filters the tree by key or value.',
  ],
  faq: [
    {
      q: 'How do I use JSON Viewer?',
      a: 'Enter your own values and review the json field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
