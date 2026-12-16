import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'youtube-tag-generator',
  category: 'social',
  title: 'YouTube Tag Generator',
  description:
    'Tags and keyword ideas from a title. Work directly in your browser without uploading your files or creating an account.',
  intro:
    'Tags and keyword ideas from a title. Work directly in your browser without uploading your files or creating an account.\n\nEnter your own values and review the video title field before creating the result. The suggestions are phrases from your own title. They do not include external popularity or search volume estimates.',
  keywords: [
    'youtube tag generator',
    'video title tool',
    'social utilities',
    'youtube-tag-generator online',
  ],
  related: ['social/meta-tag-generator', 'social/serp-snippet-preview'],
  howItWorks: [
    'Enter your own values and review the video title field before creating the result.',
    'The suggestions are phrases from your own title. They do not include external popularity or search volume estimates.',
  ],
  faq: [
    {
      q: 'How do I use YouTube Tag Generator?',
      a: 'Enter your own values and review the video title field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
