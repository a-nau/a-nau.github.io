# a-nau.github.io

Personal website of Alex Naumann, built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Run locally

With Docker (no Node.js needed): `scripts/dev-docker.sh`, then open http://localhost:4321.
Stop it with `scripts/dev-docker.sh stop`.

Without Docker: requires Node.js >= 22.12 and [pnpm](https://pnpm.io) (`corepack enable`).

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static output in dist/
```

The build never calls the GitHub API: stars, forks and activity on `/projects` are loaded by the
visitor's browser (one request per repository owner, cached for an hour).

## Where things live

| What | File |
| --- | --- |
| Name, links, navigation, footer | `src/site.config.ts` |
| Home page summary | `src/content/about.md` |
| Publications (one file per paper, abstract as body) | `src/content/publications/*.md` |
| Projects (also generates the GitHub profile README) | `src/content/projects.yml` |
| Blog posts | `src/content/blog/*.md` |
| News | `src/content/updates/YYYY-MM-DD-*.md` |
| Images for publications | `public/assets/img/publications/` |

To feature a paper on the home page, set `selected: true` in its frontmatter. To enable the
BibTeX copy button, add a `bibtex: |` block.

## Deployment

`.github/workflows/deploy.yml` builds and deploys on every push to `master` (or `main`). In the repository
settings, Pages → Source must be set to **GitHub Actions**.

### GitHub profile README

The build also publishes `/profile-readme.md`, generated from `src/content/projects.yml`. The
workflow in [`a-nau/a-nau`](https://github.com/a-nau/a-nau) (a copy is in
`scripts/profile-readme-workflow.yml`) downloads it daily and commits it as the profile README.

## Credits

The theme is based on [myscholar](https://github.com/mychiffonn/myscholar) by My (Chiffon) Nguyen,
licensed under the Apache License 2.0 (see `LICENSE`). This repository contains modifications:
publications are read from Markdown instead of BibTeX, projects come from a YAML file with
build-time GitHub stats, publication detail pages were added, and demo content and
Cloudflare-specific configuration were removed. Site content (text, images, publications) is
© Alex Naumann, all rights reserved.
