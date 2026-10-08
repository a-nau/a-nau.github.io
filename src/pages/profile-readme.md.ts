/**
 * GitHub profile README (github.com/a-nau), generated from src/content/projects.yml.
 *
 * Published at /profile-readme.md; the workflow in the a-nau/a-nau repository
 * downloads it on a schedule and commits it as README.md when it changed.
 */
import type { APIRoute } from "astro"

import { PROFILE, SITE } from "@site-config"
import { getProjectsByStatus } from "@/lib/projects"

const SOURCE =
  "https://github.com/a-nau/a-nau.github.io/blob/master/src/content/projects.yml"

function badge(alt: string, src: string, href: string): string {
  return `<a href="${href}"><img src="${src}" alt="${alt}"/></a>`
}

export const GET: APIRoute = async () => {
  const groups = await getProjectsByStatus()

  const sections = groups.map(({ title, projects }) => {
    const items = projects.map(({ data, repoUrl, badges: projectBadges }) => {
      const parts = [
        `- [${data.title}](${repoUrl}) <sub>${data.tags.join(" · ")}</sub>: ${data.description.trim()}`,
      ]
      if (data.paper) parts.push(`Code of our paper *"${data.paper}"*.`)
      if (data.url) parts.push(`[Website](${data.url})`)
      const badges = [
        badge(
          "GitHub stars",
          `https://img.shields.io/github/stars/${data.repo}?style=social`,
          repoUrl,
        ),
        ...projectBadges.map(({ label, src, href }) =>
          badge(label, src, href),
        ),
      ]
      if (data.colab) {
        badges.push(
          badge(
            "Open in Colab",
            "https://colab.research.google.com/assets/colab-badge.svg",
            data.colab,
          ),
        )
      }
      return `${parts.join(" ")} ${badges.join(" ")}`
    })
    return `### ${title}\n\n${items.join("\n")}`
  })

  const body = `<!-- Generated from ${SOURCE}. Edit that file, not this README. -->

### Hi there 👋

${PROFILE.tagline}. More about me and my research on [${new URL(SITE.href).host}](${SITE.href}),
including my [publications](${SITE.href}/publications) and [projects](${SITE.href}/projects).

${sections.join("\n\n")}
`

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  })
}
