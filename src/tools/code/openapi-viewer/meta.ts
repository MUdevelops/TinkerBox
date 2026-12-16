import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'openapi-viewer',
  category: 'code',
  title: 'OpenAPI Viewer',
  description:
    'Readable endpoint list from an OpenAPI or Swagger file. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Readable endpoint list from an OpenAPI or Swagger file. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the openapi json or yaml field before creating the result. Paste a JSON or YAML specification. Each operation in paths is shown with its method, path and summary.',
  keywords: [
    'openapi viewer',
    'openapi json or yaml tool',
    'code utilities',
    'openapi-viewer online',
  ],
  related: ['code/htaccess-nginx-generator', 'code/url-parser'],
  howItWorks: [
    'Enter your own values and review the openapi json or yaml field before creating the result.',
    'Paste a JSON or YAML specification. Each operation in paths is shown with its method, path and summary.',
  ],
  faq: [
    {
      q: 'How do I use OpenAPI Viewer?',
      a: 'Enter your own values and review the openapi json or yaml field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
