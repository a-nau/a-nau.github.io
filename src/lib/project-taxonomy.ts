/** Topic tags shown on project cards; the first tag also picks the card icon */
export const PROJECT_TAGS = [
  "Autonomous Driving",
  "Computer Vision",
  "Web Development",
  "Developer Tools",
] as const

export type ProjectTag = (typeof PROJECT_TAGS)[number]

/** Sections of the projects page, in display order */
export const PROJECT_STATUSES = {
  active: "Active",
  earlier: "Earlier projects",
} as const

export type ProjectStatus = keyof typeof PROJECT_STATUSES
