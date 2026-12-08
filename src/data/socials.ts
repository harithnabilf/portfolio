// Your accounts, in the order they appear in the top bar.
// To rename one later, change only its handle. An empty handle hides it.
// `url` overrides the link built from the handle (Facebook uses a share link).
// The email address is written out under the headline instead of being an icon here.

export type SocialId =
  | 'linkedin'
  | 'github'
  | 'instagram'
  | 'tiktok'
  | 'youtube'
  | 'threads'
  | 'x'
  | 'facebook'
  | 'email';

interface Account {
  id: SocialId;
  label: string;
  handle: string;
  url?: string;
}

const accounts: Account[] = [
  { id: 'linkedin', label: 'LinkedIn', handle: 'harithnabilf' },
  { id: 'github', label: 'GitHub', handle: 'harithnabilf' },
  { id: 'instagram', label: 'Instagram', handle: 'harithnabilfarouk' },
  { id: 'tiktok', label: 'TikTok', handle: 'harithnabilf' },
  { id: 'youtube', label: 'YouTube', handle: 'harithnabilfff' },
  { id: 'threads', label: 'Threads', handle: 'harithnabilfarouk' },
  { id: 'x', label: 'X', handle: 'harithnabilfrk' },
  { id: 'facebook', label: 'Facebook', handle: 'Harith Nabil', url: 'https://www.facebook.com/share/1FQ16zJdWH/' },
];

const profileUrl: Record<SocialId, (handle: string) => string> = {
  linkedin: (h) => `https://www.linkedin.com/in/${h}/`,
  github: (h) => `https://github.com/${h}`,
  instagram: (h) => `https://www.instagram.com/${h}/`,
  tiktok: (h) => `https://www.tiktok.com/@${h}`,
  youtube: (h) => `https://www.youtube.com/@${h}`,
  threads: (h) => `https://www.threads.com/@${h}`,
  x: (h) => `https://x.com/${h}`,
  facebook: (h) => `https://www.facebook.com/${h}`,
  email: (h) => `mailto:${h}`,
};

export const socials = accounts
  .filter((a) => a.handle.trim() !== '')
  .map((a) => ({ ...a, url: a.url ?? profileUrl[a.id](a.handle) }));

export type SocialLink = (typeof socials)[number];
