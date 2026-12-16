import { defineTool } from '@/lib/tool';
export default defineTool({
  slug: 'encrypted-notepad',
  category: 'security',
  title: 'Encrypted Notepad',
  description:
    'Encrypt a note with a password and download the ciphertext for later decryption. Process the input locally in your browser.',
  intro:
    'Encrypt a note with a password and download the ciphertext for later decryption. Process the input locally in your browser.\n\nEnter your own values and review the action field before creating the result. Use at least eight characters. Save the encrypted text yourself and keep the passphrase separate because there is no recovery.',
  keywords: ['encrypted notepad', 'action tool', 'security utilities', 'encrypted-notepad online'],
  related: ['security/encrypt-file', 'security/encrypt-text'],
  howItWorks: [
    'Enter your own values and review the action field before creating the result.',
    'Use at least eight characters. Save the encrypted text yourself and keep the passphrase separate because there is no recovery.',
  ],
  faq: [
    {
      q: 'How do I use Encrypted Notepad?',
      a: 'Enter your own values and review the action field before creating the result.',
    },
    {
      q: 'Where is the input processed?',
      a: 'Processing runs inside this tab. Save your result before you close the page.',
    },
  ],
});
