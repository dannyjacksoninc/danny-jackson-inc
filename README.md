# Danny Jackson Inc.

**Live site:** https://danny-jackson-inc.pages.dev/

Hosted on Cloudflare Pages. Pushes to `main` deploy automatically.

A personal library of free, open-source browser tools. Plain HTML, CSS, and
JavaScript. No build step, dependencies, backend, accounts, or analytics.

## Included tools

- **Live Earnings Counter** — enter either an hourly rate or annual salary, then
  watch gross earnings rise from $0 in whole-dollar increments. Salary uses
  2,080 work hours per year. Escape returns to setup. Nothing is saved.
- **Just Focus** — a timer with 25-minute, 50-minute, and 5-minute presets,
  custom durations, pause/resume, and reset. The timer derives its countdown
  from a deadline, so background tab throttling does not slow it down. Keep
  its tab open. Nothing is saved.
- **Reading Time** — local word and character counts and a reading estimate
  based on a chosen speed. Counts word-like segments, and characters include
  spaces and line breaks. Nothing is saved or uploaded.

## Local preview

Serve the `dist` directory with any static server. For example:

```sh
python3 -m http.server 8000 --directory dist
```

Then open `http://localhost:8000`. No package installation is required.

## Deploy to Cloudflare Pages for free

1. Create a GitHub repository and upload this folder's contents. Keep the
   `dist` folder intact. Choose Public if you want browsable public source.
2. In Cloudflare, create a Pages project using the GitHub repository.
3. Use these settings:

   | Setting | Value |
   | --- | --- |
   | Framework preset | None |
   | Build command | Leave blank |
   | Build output directory | `dist` |
   | Root directory | Leave at repository root |

4. Choose an available project name, such as `danny-jackson-inc`. Cloudflare
   supplies the corresponding `pages.dev` subdomain, subject to availability.
5. Deploy. Future pushes to the production branch update the site.

All tools live inside this single project, at `/tools/live-earnings/`,
`/tools/focus-timer/`, and `/tools/reading-time/`. Separate repositories and
subdomains are optional. A `pages.dev` subdomain is not ownership of a custom
domain such as a `.com`.

Official documentation:
- https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://developers.cloudflare.com/pages/platform/limits/

Static hosting is designed for Cloudflare's free tier and remains subject to
its plan limits. These tools make no paid API calls.

## Contact, donations, and GitHub

Edit `dist/config.js` to set the public email, GitHub repository URL, and HTTPS
donation URL. The contact address is `dannyjacksoninc@gmail.com`. Email links
open the visitor's email app with that recipient; this is not a contact form
or an inbox integration and does not expose Gmail access.

Until a donation URL is supplied, the support section says the tip jar is
opening soon. No payments are collected. With a valid HTTPS link, the donation
button opens that provider. The provider controls any payment processing fees.

Without a GitHub URL, Source links download the complete source ZIP, including
the MIT license. With a GitHub URL, the hub's Source links open that repository.

Never put credentials or private API keys in these public files.

## Adding a tool

1. Add a folder under `dist/tools/` containing its `index.html` and assets.
2. Add a card in `dist/index.html`, with `data-tool`, `data-category`, and
   `data-keywords` so search and filters can find it.
3. Update the visible collection counts and filter labels.
4. Regenerate the source download and push the changes.

The source download is `dist/downloads/danny-jackson-inc-source.zip`. Include
`dist`, `README.md`, and `LICENSE`, excluding the source ZIP itself to avoid
recursion. It should match the version you deploy.

## License

MIT. See `LICENSE` or the site's `license.txt`.
