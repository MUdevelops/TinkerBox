import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'extractive-summarizer',
  category: 'text',
  title: 'Text Summarizer',
  description:
    'Pick the key sentences of a long text, on device. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Pick the key sentences of a long text, on device. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the article field before creating the result. Sentences are ranked by recurring words and returned in their original order. The output quotes your text directly.',
  keywords: [
    'extractive summarizer',
    'article tool',
    'text utilities',
    'extractive-summarizer online',
  ],
  related: ['text/extract-emails', 'text/email-list-cleaner'],
  howItWorks: [
    'Enter your own values and review the article field before creating the result.',
    'Sentences are ranked by recurring words and returned in their original order. The output quotes your text directly.',
  ],
  faq: [
    {
      q: 'How do I use Text Summarizer?',
      a: 'Enter your own values and review the article field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
