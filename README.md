# Day-1 Protfolio AFK

Dipan Dash's personal portfolio. The site is hosted on GitHub Pages.

[Visit the portfolio](https://imddash.github.io/Day-1-Protfolio-AFK/)

## Run locally

Serve the repository root with `python -m http.server 8000` and open http://localhost:8000/.

## Rebuild interactive components

From `portfolio-ui`, run `npm ci` followed by `npm run build`. The generated files are written to `ui-assets/` and committed for GitHub Pages.

## Structure

- HTML and CSS files contain the portfolio and case studies.
- `illustrations/` and `icons/` contain local visual assets.
- `portfolio-ui/` contains the React components and build configuration.
- `ui-assets/` contains the generated browser bundles.

Third-party sources are documented in [THIRD_PARTY.md](portfolio-ui/THIRD_PARTY.md).
