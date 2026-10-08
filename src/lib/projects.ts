/**
 * Curated projects (src/content/projects.yml).
 *
 * The build never calls the GitHub API. Stars, forks, language and activity
 * are fetched by the visitor's browser on the /projects page; CI and PyPI
 * badges are images served by GitHub / pepy.tech and update on their own.
 */
import { getCollection, type CollectionEntry } from "astro:content"

import {
  PROJECT_STATUSES,
  type ProjectStatus,
} from "@/lib/project-taxonomy"
import projectsYaml from "/src/content/projects.yml?raw"

/** getCollection() sorts by id; recover the order the projects are listed in the YAML file. */
const yamlOrder = [...projectsYaml.matchAll(/^- id:\s*(\S+)/gm)].map(
  ([, id]) => id,
)

export interface Badge {
  label: string
  src: string
  href: string
}

export interface Project {
  id: string
  data: CollectionEntry<"projects">["data"]
  repoUrl: string
  descriptionHtml: string
  badges: Badge[]
}

export function getBadges({ repo, ci, pypi }: Project["data"]): Badge[] {
  const badges: Badge[] = []
  if (ci) {
    badges.push({
      label: "CI status",
      src: `https://github.com/${repo}/actions/workflows/${ci}/badge.svg`,
      href: `https://github.com/${repo}/actions/workflows/${ci}`,
    })
  }
  if (pypi) {
    badges.push({
      label: "PyPI downloads",
      src: `https://static.pepy.tech/badge/${pypi}/month`,
      href: `https://pypi.org/project/${pypi}/`,
    })
  }
  return badges
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

/** Render the small inline-Markdown subset used in descriptions: links, `code`, *emphasis*. */
export function renderInlineMarkdown(markdown: string): string {
  return escapeHtml(markdown)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(
      /\[([^\]]+)\]\(([^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
    )
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
}

export async function getProjects(): Promise<Project[]> {
  const entries = (await getCollection("projects")).sort(
    (a, b) => yamlOrder.indexOf(a.id) - yamlOrder.indexOf(b.id),
  )
  return entries.map(({ id, data }) => ({
    id,
    data,
    repoUrl: `https://github.com/${data.repo}`,
    descriptionHtml: renderInlineMarkdown(data.description),
    badges: getBadges(data),
  }))
}

/** Projects grouped into the page sections (active first), in YAML order */
export async function getProjectsByStatus(): Promise<
  { status: ProjectStatus; title: string; projects: Project[] }[]
> {
  const projects = await getProjects()
  return (Object.keys(PROJECT_STATUSES) as ProjectStatus[])
    .map((status) => ({
      status,
      title: PROJECT_STATUSES[status],
      projects: projects.filter((p) => p.data.status === status),
    }))
    .filter(({ projects }) => projects.length > 0)
}
