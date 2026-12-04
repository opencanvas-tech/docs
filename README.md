# OpenCanvas Docs

Public documentation for OpenCanvas products, published at https://docs.opencanvas.tech with
[Starlight](https://starlight.astro.build) on GitHub Pages. This repository is public: put nothing here that is not ready to be read by
anyone.

- `src/content/docs/`: the pages, in Markdown, one directory per product.
- `npm run dev`: preview locally. `npm run build`: build into `dist/`.
- Merging to `main` publishes (`.github/workflows/deploy.yml`), after the same checks a pull request runs (`check.yml`).

## Publishing setup

Set once, outside this repository:

- **Pages:** Settings › Pages › Build and deployment › Source: **GitHub Actions**; custom domain `docs.opencanvas.tech`, with Enforce HTTPS.
- **DNS:** in the `opencanvas.tech` zone on Cloudflare, a `CNAME` record `docs` → `opencanvas-tech.github.io`, **DNS only** (grey cloud),
  so GitHub can issue the certificate.

## Partner+ MCP tools

`src/content/docs/partnerplus/mcp/tools.mdx` is generated from `data/partnerplus-agent-tools.json`, a snapshot of the tools and
permissions the Partner+ MCP server offers, exported from the product's agent catalogue. Refresh the snapshot, then `npm run generate`.
