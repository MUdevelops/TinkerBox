/** Enable page-view tracking only on an explicitly enabled production build. */
export function analyticsFlag(env: Record<string, string | undefined>): 'true' | 'false' {
  const explicit = env.NEXT_PUBLIC_ANALYTICS;
  if (explicit === 'true' || explicit === 'false') return explicit;
  return env.VERCEL === '1' && env.VERCEL_ENV === 'production' ? 'true' : 'false';
}
