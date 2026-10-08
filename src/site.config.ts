import type {
  FooterConfig,
  LinkConfig,
  ProfileConfig,
  PublicationConfig,
  SiteConfig,
} from "@/types"

export const SITE: SiteConfig = {
  title: "Alex Naumann",
  description:
    "Alex Naumann: Applied Research on Autonomous Systems and Physical AI",
  href: "https://a-nau.github.io",
  author: "Alex Naumann",
  dir: "ltr",
  defaultPageImage: "/assets/icons/icon.png",
  defaultPostImage: "/assets/icons/icon.png",

  locale: {
    lang: "en-US",
    options: {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    },
  },

  // Table of contents depth shared by blog posts and project detail pages.
  tocMaxDepth: 3,

  blog: {
    featuredPostCount: 3,
    postsPerPage: 8,
    shareActions: ["linkedin", "email"],
  },

  home: {
    careerHighlightCount: 0,
    updateCount: 0,
    publicationCount: 2,
  },

  favicon: "/favicon.ico",
  prerender: true,
  npmCDN: "https://cdn.jsdelivr.net/npm",
}

export const PROFILE: ProfileConfig = {
  name: SITE.title,
  tagline: "Applied Research on Autonomous Systems and Physical AI",
  email: "charger_oases_7h@icloud.com",
  emailNote: "Anonymized relay address, but it reliably reaches me.",
  links: {
    github: "https://github.com/a-nau",
    linkedin: "https://www.linkedin.com/in/alexander-naumann",
    googleScholar:
      "https://scholar.google.com/citations?user=wCcE6DAAAAAJ",
  },
  highlightLinks: ["googleScholar"],
  linksPlacement: {
    header: ["email", "github", "linkedin", "googleScholar"],
    about: false,
    footer: false,
  },
}

export const NAV_LINKS: LinkConfig[] = [
  { href: "/publications", label: "Publications" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
]

export const NAVIGATION: LinkConfig[] = NAV_LINKS.map(({ href, label }) => ({
  href,
  label,
}))

export const PUB_CONFIG: PublicationConfig = {
  maxFirstAuthors: 6,
  maxLastAuthors: 1,
  highlightAuthor: {
    firstName: "Alexander",
    lastName: "Naumann",
    // Publications list the full name; also match the short form
    aliases: ["A. Naumann", "Alex Naumann"],
  },
  equalSymbols: {
    first: "*",
    second: "†",
    third: "‡",
    last: "§",
  },
}

export const FOOTER: FooterConfig = {
  credits: true,
  footerLinks: [],
}

if (import.meta.env.DEV && typeof window === "undefined") {
  const {
    FooterConfigSchema,
    ProfileConfigSchema,
    PublicationConfigSchema,
    SiteConfigSchema,
  } = await import("@/schemas")
  SiteConfigSchema.parse(SITE)
  ProfileConfigSchema.parse(PROFILE)
  FooterConfigSchema.parse(FOOTER)
  PublicationConfigSchema.parse(PUB_CONFIG)
}
