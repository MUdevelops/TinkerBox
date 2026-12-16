import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'readability-score',
  category: 'text',
  title: 'Readability Score',
  description:
    'Flesch reading ease, grade level and long-sentence finder. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Flesch reading ease, grade level and long-sentence finder. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the english text field before creating the result. The syllable count uses English vowel groups. Treat the reading grade as an estimate, especially for names and abbreviations.',
  keywords: [
    'readability score',
    'english text tool',
    'text utilities',
    'readability-score online',
  ],
  related: ['text/word-counter', 'text/text-diff'],
  howItWorks: [
    'Enter your own values and review the english text field before creating the result.',
    'The syllable count uses English vowel groups. Treat the reading grade as an estimate, especially for names and abbreviations.',
  ],
  faq: [
    {
      q: 'How do I use Readability Score?',
      a: 'Enter your own values and review the english text field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
