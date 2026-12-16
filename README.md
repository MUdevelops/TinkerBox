# TinkerBox

**Useful tools for work and everyday life.** TinkerBox is a browser-first toolbox for documents, images, code, text, design, calculations, and business tasks. There is no account or database. Selected tools process files entirely on the device; tool pages explain any format or browser limits.

The current catalog has **899 tool routes, including presets**. Presets are focused entry points that reuse a host tool with options already selected. The total is a route count, not a count of distinct processing engines.

## Local development

Requirements: Node.js 24 and pnpm 11.

```bash
pnpm install --frozen-lockfile
pnpm run dev
```

Open `http://localhost:3000`. Build and serve the managed Next.js app locally with

```bash
pnpm run build
pnpm start
```

The production configuration is in `.env.production`. It sets the canonical domain from `NEXT_PUBLIC_SITE_URL`, enables indexing, and disables analytics and error-reporting integrations.

## SEO and static output

- Each category and tool has its own static route and page metadata.
- Canonical URLs and Open Graph metadata use `NEXT_PUBLIC_SITE_URL`.
- `/robots.txt` and `/sitemap.xml` are generated from the category and tool registry at build time.
- The custom 404 page uses the Tinkerbox mascot artwork.
- JSON-LD describes the site, tool pages, categories, and FAQs where applicable.
- User files stay in the browser for local-capable tools; analytics are disabled in the shipped build.

## Hostinger

For GitHub-connected auto-deploys, use Hostinger's **Web App** deployment flow, choose **Next.js**, select Node.js 24 and the package manager matching the lockfile, then set:

- Build command: `pnpm run build`
- Output directory: `.next`
- Root directory: `/`

Hostinger's Node.js Git deployment rebuilds on each push. See [HOSTINGER-DEPLOY.md](HOSTINGER-DEPLOY.md) for setup notes and static-host alternatives.

## Adding a tool

Tools live under `src/tools/<category>/<slug>/`. A normal tool separates metadata, user-facing strings, options, processing logic, the React adapter, and logic/browser checks. Shared shells keep text transforms, file converters, generators, calculators, inspectors, and visual editors consistent. The generated registry creates static pages and loads each implementation on demand.

## Privacy and external services

No analytics or error-reporting service is enabled. Tool code should process content locally unless the tool's purpose requires a network request; such exceptions must be clear in that tool's page. Do not add remote fonts, scripts, image services, or APIs to the shared site experience.

## License

This project is derived from Open Jellykit, licensed under MIT; its original copyright and permission notice remain in [LICENSE](LICENSE). Third-party libraries, fonts, and bundled engines retain their own licenses, listed on the generated `/licenses/` page and in their source notices.

