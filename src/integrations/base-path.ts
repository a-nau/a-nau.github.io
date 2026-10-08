/**
 * Lets the site run under a sub-path, e.g. https://a-nau.github.io/website/
 * when deployed from a repository that isn't <user>.github.io.
 *
 * Astro's `base` option already prefixes its own assets (/_astro/…), but the
 * theme and the content use plain root-relative URLs ("/blog",
 * "/assets/img/…", "/fonts/…"). After the build, this rewrites those in the
 * HTML, CSS, XML and manifest files. Absolute URLs (including links to other
 * pages on the same domain, like https://a-nau.github.io/tampar) stay as they are.
 */
import { readdir, readFile, writeFile } from "node:fs/promises"
import { extname, join } from "node:path"
import { fileURLToPath } from "node:url"

import type { AstroIntegration } from "astro"

const REWRITTEN_EXTENSIONS = new Set([".html", ".css", ".xml", ".webmanifest", ".json", ".txt"])

async function* walk(dir: string): AsyncGenerator<string> {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(path)
    else yield path
  }
}

export function prefixRootPaths(text: string, base: string): string {
  // "/x" (but not "//x" and not already "/base/…" or "/base")
  const name = base.slice(1).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const root = `(/(?!/|${name}(?:[/"')]|$)))`
  return (
    text
      // HTML attributes
      .replace(
        new RegExp(`(\\s(?:href|src|action|poster|data-src)=)(["'])${root}`, "g"),
        `$1$2${base}$3`,
      )
      // srcset lists: every candidate URL
      .replace(/(\ssrcset=)(["'])([^"']*)\2/g, (_, attr, quote, list: string) => {
        const items = list.split(",").map((item) =>
          item.replace(new RegExp(`^(\\s*)${root}`), `$1${base}$2`),
        )
        return `${attr}${quote}${items.join(",")}${quote}`
      })
      // CSS url(/…) (in stylesheets and inline styles)
      .replace(new RegExp(`(url\\(\\s*["']?)${root}`, "g"), `$1${base}$2`)
      // JSON / manifest values: "src": "/…", "start_url": "/"
      .replace(
        new RegExp(`("(?:src|start_url|scope|url)"\\s*:\\s*")${root}`, "g"),
        `$1${base}$2`,
      )
  )
}

export default function basePath(base: string | undefined): AstroIntegration {
  return {
    name: "base-path",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        if (!base || base === "/") return
        const root = fileURLToPath(dir)
        let count = 0
        for await (const file of walk(root)) {
          if (!REWRITTEN_EXTENSIONS.has(extname(file))) continue
          const text = await readFile(file, "utf8")
          const rewritten = prefixRootPaths(text, base)
          if (rewritten !== text) {
            await writeFile(file, rewritten)
            count++
          }
        }
        logger.info(`Prefixed root-relative URLs with ${base} in ${count} files`)
      },
    },
  }
}
