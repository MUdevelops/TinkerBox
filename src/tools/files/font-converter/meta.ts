import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'font-converter',
  category: 'files',
  title: 'Font Converter',
  description:
    'Pack TTF or OTF fonts into WOFF or unpack WOFF back into its original format. Process the input locally in your browser.',
  intro:
    'Pack TTF or OTF fonts into WOFF or unpack WOFF back into its original format. Process the input locally in your browser.\n\nChoose a local file and review the preview field before creating the result. TTF and OTF files are packaged in WOFF without changing outlines. Unpacking recovers the original outline format.',
  keywords: ['font converter', 'preview tool', 'files utilities', 'font-converter online'],
  related: ['files/batch-file-rename', 'files/batch-image-processor'],
  howItWorks: [
    'Choose a local file and review the preview field before creating the result.',
    'TTF and OTF files are packaged in WOFF without changing outlines. Unpacking recovers the original outline format.',
  ],
  faq: [
    {
      q: 'How do I use Font Converter?',
      a: 'Choose a local file and review the preview field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
