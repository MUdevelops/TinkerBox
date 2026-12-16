import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'json-to-code-classes',
  category: 'code',
  title: 'JSON to Classes',
  description:
    'Generate a flat class from a sample JSON object for Python, Kotlin, Dart, Go or Swift. Process the input locally in your browser.',
  intro:
    'Generate a flat class from a sample JSON object for Python, Kotlin, Dart, Go or Swift. Process the input locally in your browser.\n\nEnter your own values and review the language field before creating the result. Paste a flat JSON object. Check generated identifiers for reserved words and refine nested object types before compiling.',
  keywords: [
    'json to code classes',
    'language tool',
    'code utilities',
    'json-to-code-classes online',
  ],
  related: ['code/uuid-generator', 'code/nanoid-generator'],
  howItWorks: [
    'Enter your own values and review the language field before creating the result.',
    'Paste a flat JSON object. Check generated identifiers for reserved words and refine nested object types before compiling.',
  ],
  faq: [
    {
      q: 'How do I use JSON to Classes?',
      a: 'Enter your own values and review the language field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
