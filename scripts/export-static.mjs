import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

// The export's per-page offline manifest reads Turbopack chunk references.
const next = createRequire(import.meta.url).resolve('next/dist/bin/next');
execFileSync(process.execPath, [next, 'build'], {
  stdio: 'inherit',
  env: { ...process.env, TINKERBOX_STATIC_EXPORT: '1' },
});
