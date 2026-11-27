// Cloudflare CLI (`cf`) project configuration — pinned to cf 1.0.0-rc.4.
// https://developers.cloudflare.com/cf/projects/cloudflare-config/
//
// This site is a static-assets-only Worker: Astro builds 76 static pages (five
// languages, one 404) into dist/ and there is no server logic anywhere. So there
// is deliberately no `entrypoint` here — cf treats a Worker with assets and no
// entrypoint as an "assets-only Worker".
//
// There is also no asset directory key. `cloudflare.config.ts` has no
// `assets.directory` field; the directory is passed positionally at deploy time
// (`cf deploy ./dist`). See the note above `assets` below.
//
// The `cf` package provides this `cf/config` module, so it must be resolvable
// from node_modules (a devDependency) or installed globally.
import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    // Required. Becomes the Worker name; also the name Cloudflare uses to
    // identify the deployment in the dashboard. Independent of the domain.
    //
    // `coryso-website` is what the first `cf deploy` actually created, and it is
    // the name the `coryso.com` custom domain is attached to. The folder was
    // renamed from `coryso-landing` after that deploy, so the config and the
    // platform now agree; a different name here would upload a second Worker and
    // leave the hostname on the first one.
    name: "coryso-website",

    // Required. Selects the Workers runtime version. Set to the date this file
    // was authored, per Cloudflare's guidance to use today's date.
    compatibilityDate: "2026-11-24",

    // Runtime behavior for the built assets only — this object does not select
    // which directory is uploaded. dist/ arrives via `cf deploy ./dist`.
    assets: {
      // Astro builds with `trailingSlash: 'always'` + `format: 'directory'`,
      // so every page is `<route>/index.html`. `auto-trailing-slash` serves
      // folder index files WITH a trailing slash (`/products/` -> 200
      // dist/products/index.html) and redirects the slashless form
      // (`/products` -> 307 /products/), while serving standalone files like
      // dist/404.html without a slash. That is exactly the Astro canonical
      // shape; `force-trailing-slash` would also rewrite the 404 file path.
      htmlHandling: "auto-trailing-slash",

      // Serve the real dist/404.html with a genuine 404 status for any request
      // that matches no asset. Default is "none", which returns a bare
      // "404 Not Found" with no HTML body.
      notFoundHandling: "404-page",
    },

    // Custom domain for the apex. A plain string here publishes the Worker to
    // production traffic only. (Object form would select preview traffic too.)
    // This is the cf equivalent of Wrangler's `routes[].custom_domain = true`.
    domains: ["coryso.com"],

    // Do not also serve this site at <name>.<subdomain>.workers.dev. Every page
    // declares https://coryso.com as its canonical URL and in the sitemap, so a
    // second reachable hostname would only create duplicate content.
    workersDev: false,

    // accountId is intentionally omitted. It is account-level, not project
    // config, and non-interactive deploys supply it via CLOUDFLARE_ACCOUNT_ID.
  },
});
