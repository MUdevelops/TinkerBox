# Deploy TinkerBox

Use the managed Next.js preset in hPanel with Node 24, pnpm, repository
`MUdevelops/TinkerBox`, branch `main`, root `./`, command `pnpm run build` and
output directory `.next`. If a start command is requested, use `pnpm start`.
Enable automatic deployment for pushes to main.

The managed build generates the service worker in public before webpack runs.
Pages and assets are cached as they are used. Load a tool and its required
libraries online before using it offline. The managed build does not read out/.

For a separate static host, run `pnpm run build:static` on a machine that
supports Turbopack. This command exports to `out/`, adds per-page offline
manifests and runs the static license and SEO checks. Upload the contents of
`out/` only to a static document root.

After deployment, check the current commit in hPanel and open the homepage,
`/robots.txt`, `/sitemap.xml` and a tool URL over HTTPS.
