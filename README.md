# Pot Hole Hound — Public Site

This repository hosts the public-facing pages for [Pot Hole Hound](https://potholehound.com), the crowdsourced road damage mapping app.

The actual app code lives in a separate (private) repository. **This repo is intentionally public** because GitHub Pages on the free plan only serves public repos.

## Pages

- `/` — Landing page (`index.md`)
- `/privacy/` — Privacy policy (required for App Store / Play Store)
- `/support/` — Support and FAQ page

## Hosting

Served via GitHub Pages from this repo's `main` branch (root folder).

When configured, the URLs will be:

- Landing: `https://<github-username>.github.io/potholehound-site/`
- Privacy: `https://<github-username>.github.io/potholehound-site/privacy/`
- Support: `https://<github-username>.github.io/potholehound-site/support/`

After a custom domain (`potholehound.com`) is configured, those URLs will redirect to the custom domain automatically.

## Editing

All pages are markdown. Edit, commit, push — GitHub Pages auto-rebuilds and republishes within 1-2 minutes.

The default Jekyll theme renders the markdown into a clean, mobile-responsive page automatically. No HTML required.
