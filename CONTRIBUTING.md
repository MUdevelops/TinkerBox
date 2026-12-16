# Contributing to TinkerBox

Thanks for helping improve TinkerBox. Keep the shared toolbox fast, accessible, and private.

## Setup

Use Node.js 24 and the repository package manager.

```bash
npm ci
npm run dev
```

## Adding or updating a tool

Read [docs/ADDING_A_TOOL.md](docs/ADDING_A_TOOL.md) before opening a change. Each tool lives under `src/tools/<category>/<slug>/`. Reuse the shared shell that matches how the tool works and keep its processing logic independent from React.

```bash
pnpm new:tool <category> <slug> --shell <text|file|generator|calculator|inspector|visual>
```

## Key rules

- Keep file and text handling on-device whenever technically possible. If a feature requires a network request, explain what is sent and why in its own tool page.
- Review dependency, font, model, and asset licenses. Preserve the MIT and third-party notices already in the repository.
- Keep user-facing copy in the tool string and metadata files.
- Lazy-load large libraries. Use workers with progress and cancellation for long-running work.
- Keep controls labeled, keyboard-accessible, responsive, and respectful of reduced-motion settings.
- The product identity is defined in `src/site.config.ts`.

Build the static site with `npm run build`. The production export is written to `out/`.
