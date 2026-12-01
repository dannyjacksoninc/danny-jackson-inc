# Danny Jackson Inc.

**Live site:** https://danny-jackson-inc.pages.dev/

A personal collection of free-to-use browser tools by Danny Jackson.
The applications and code are proprietary. Free access to the hosted tools
does not grant permission to copy, redistribute, rebrand, or republish them.
See `LICENSE` for the current ownership and usage notice.

## Tools

- **Live Earnings Counter**: gross earnings since pressing Start, displayed in
  whole dollars. Annual salary uses 2,080 work hours per year.
- **Just Focus**: a focus timer with presets, custom durations, pause, and reset.
- **Reading Time**: local word and character counts with adjustable reading speed.

All tools run in the browser. No backend, accounts, analytics, or paid API calls.

## Owner development and hosting

This repository should be private. Cloudflare Pages can deploy from the
authorized GitHub repository while the hosted website remains public.

Production branch: `main`. Framework: None. Build command: blank.
Build output directory: `dist`. Repository root is the build root.

Local preview: `python3 -m http.server 8000 --directory dist`.

Contact and donation settings are in `dist/config.js`. Donation payments
remain disabled until a valid HTTPS donation link is supplied.

## Adding a tool

Add its files below `dist/tools/`, add its card in `dist/index.html`, and
update the displayed tool counts. Push to `main` to deploy automatically.

## Ownership and earlier releases

The current version uses the notice in `LICENSE`, also served at
`/license.txt`. No source archive is distributed by the hosted site.
Earlier releases were published under MIT; this update does not purport
to revoke rights already granted for those earlier versions.
