/**
 * Publication loading and processing utilities
 */
import { getCollection, type CollectionEntry } from "astro:content"

import { PUB_CONFIG } from "@site-config"

import {
  expandHierarchicalKeywords,
  getPublicationData,
  parsePublicationKeywords,
  sortPublications,
  sortPublicationsByRelevance,
} from "./utils"
import type { Publication } from "./utils"

const EQUAL_MARKER = /\*$/

/** Strip a URL prefix so only the identifier remains (DOI or arXiv id). */
function idFromUrl(url: string | undefined, prefix: RegExp) {
  return url?.replace(prefix, "") || undefined
}

/** Map a Markdown publication entry onto the theme's Publication shape. */
function toPublication(
  entry: CollectionEntry<"publications">,
): Publication {
  const { data } = entry
  const leadingEqual = data.authors.findIndex((a) => !EQUAL_MARKER.test(a))
  return {
    id: entry.id,
    title: data.title,
    authors: data.authors.map((a) => a.replace(EQUAL_MARKER, "")),
    bibtex: data.bibtex ?? "",
    year: data.date.getFullYear(),
    month: data.date.getMonth() + 1,
    url: data.paper,
    doi: idFromUrl(data.doi, /^https?:\/\/(dx\.)?doi\.org\//),
    arxiv: idFromUrl(data.arxiv, /^https?:\/\/arxiv\.org\/abs\//),
    abstract: entry.body?.trim(),
    image: data.image,
    venue: data.venue,
    award: data.award,
    selected: data.selected,
    keywords: data.keywords.join(","),
    paper: data.paper,
    arxivpage: data.arxiv,
    // A code link to github.com gets the GitHub icon; anything else is a project website
    ...(data.code && new URL(data.code).hostname === "github.com"
      ? { code: data.code }
      : { website: data.code }),
    equalfirst: leadingEqual > 1 ? String(leadingEqual) : undefined,
  }
}

export async function loadPublicationEntries(): Promise<Publication[]> {
  return (await getCollection("publications")).map(toPublication)
}

/**
 * Load and process all publications grouped by year
 * @returns Object with publications grouped by year and years array
 */
export async function loadAllPublications() {
  try {
    const allPublications = await loadPublicationEntries()
    const sorted = sortPublications(allPublications, PUB_CONFIG)

    const processedPublicationsByYear: Record<string, any[]> = {}
    const yearsSet = new Set<number>()
    const keywordCounts = new Map<string, number>()

    for (const pub of sorted) {
      const year = pub.year || 0
      const yearStr = year.toString()

      if (!processedPublicationsByYear[yearStr]) {
        processedPublicationsByYear[yearStr] = []
      }

      processedPublicationsByYear[yearStr].push(
        getPublicationData(pub, PUB_CONFIG),
      )
      yearsSet.add(year)

      const expandedKeywords = expandHierarchicalKeywords(
        parsePublicationKeywords(pub.keywords),
      )
      for (const kw of expandedKeywords) {
        keywordCounts.set(kw, (keywordCounts.get(kw) || 0) + 1)
      }
    }

    const years = Array.from(yearsSet).sort((a, b) => b - a)

    // Flat list sorted by relevance
    const relevanceSorted = sortPublicationsByRelevance(
      allPublications,
      PUB_CONFIG,
    )
    const allPublicationsFlat = relevanceSorted.map((pub) =>
      getPublicationData(pub, PUB_CONFIG),
    )

    // Sort keywords by count (descending) then name (ascending), like blog tags
    const allKeywords = [...keywordCounts.entries()]
      .map(([keyword, count]) => ({ keyword, count }))
      .sort((a, b) => {
        const countDiff = b.count - a.count
        return countDiff !== 0 ? countDiff : a.keyword.localeCompare(b.keyword)
      })

    return {
      publicationsByYear: processedPublicationsByYear,
      years,
      allPublicationsFlat,
      allKeywords,
    }
  } catch (error) {
    console.error("Error loading publications:", error)
    return {
      publicationsByYear: {},
      years: [],
      allPublicationsFlat: [],
      allKeywords: [] as { keyword: string; count: number }[],
    }
  }
}

/**
 * Load the most recent publications, newest first
 * @param count - Number of publications to return
 */
export async function loadLatestPublications(count: number) {
  const publications = await loadPublicationEntries()
  return sortPublications(publications, PUB_CONFIG)
    .slice(0, count)
    .map((pub) => getPublicationData(pub, PUB_CONFIG))
}
