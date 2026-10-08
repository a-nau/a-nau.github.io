import { defineConfig } from "astro/config"
import sitemap from "@astrojs/sitemap"
import { satteri } from "@astrojs/markdown-satteri"
import {
  blockExpressiveCode,
  inlineExpressiveCode,
} from "./src/lib/expressive-code"
import { temmlMath } from "./src/lib/math"
import { calloutDirective } from "./src/lib/callout"
import { externalLinks } from "./src/lib/external-links"
import { headingNamespace } from "./src/lib/heading-namespace"
import { headingAnchors } from "./src/lib/heading-anchors"
import { satteriSidenotes } from "./src/plugins/satteri-sidenotes"
import { normalizeHeadings } from "./src/plugins/satteri-normalize-headings"
import basePath from "./src/integrations/base-path"

// Sub-path the site is served under, e.g. "/website" for a project repo on
// GitHub Pages. Set by the deploy workflow; empty for <user>.github.io.
const BASE_PATH = process.env.BASE_PATH?.replace(/\/$/, "") || undefined

export default defineConfig({
  site: "https://a-nau.github.io",
  base: BASE_PATH,
  compressHTML: true,
  trailingSlash: "never",
  output: "static",
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  image: {
    responsiveStyles: true,
    layout: "constrained",
    remotePatterns: [
      { protocol: "data" },
      { protocol: "https", hostname: "gravatar.com" },
    ],
  },
  integrations: [
    basePath(BASE_PATH),
    sitemap({
      filter: (page) =>
        !/\/blog\/[^/]+\/[^/]+\/?$/.test(page) &&
        !/\/people\/[^/]+\/?$/.test(page) &&
        !page.includes("/blog/tags/"),
    }),
  ],
  server: { port: 4321, host: true },
  devToolbar: { enabled: false },
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      features: { directive: true, math: true, wikilinks: true },
      mdastPlugins: [
        normalizeHeadings,
        calloutDirective,
        inlineExpressiveCode,
        temmlMath,
      ],
      hastPlugins: [
        externalLinks,
        blockExpressiveCode,
        ...satteriSidenotes(),
        headingNamespace(),
        headingAnchors(),
      ],
    }),
  },
})
