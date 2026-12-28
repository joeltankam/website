import { marked } from 'marked'
import matter from 'gray-matter'

/**
 * Project case studies live in `src/projects/<slug>.md`.
 * See docs/content.md#projects for the frontmatter convention and publishing steps.
 */

export interface ProjectScreenshot {
  src: string
  alt: string
  caption?: string
}

export interface ProjectLink {
  label: string
  url: string
}

export interface ProjectFrontmatter {
  title: string
  summary: string
  role: string
  /** Year or range, for example `2023` or `2021–2024`. */
  period: string
  tags: string[]
  links: ProjectLink[]
  screenshots: ProjectScreenshot[]
  /** Unpublished projects are never listed. */
  published: boolean
}

export interface Project {
  slug: string
  frontmatter: ProjectFrontmatter
  html: string
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const isNonEmptyString = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null

/** Returns the frontmatter problems for a project file; an empty list means it is valid. */
export function validateProjectFrontmatter(slug: string, data: Record<string, unknown>): string[] {
  const errors: string[] = []

  if (!SLUG_PATTERN.test(slug)) {
    errors.push(`file name "${slug}" must be a lowercase kebab-case slug`)
  }
  for (const field of ['title', 'summary', 'role', 'period'] as const) {
    if (!isNonEmptyString(data[field])) {
      errors.push(`"${field}" must be a non-empty string`)
    }
  }
  if (data.tags !== undefined && !(Array.isArray(data.tags) && data.tags.every(isNonEmptyString))) {
    errors.push('"tags" must be a list of strings')
  }
  if (data.links !== undefined) {
    const valid = Array.isArray(data.links) && data.links.every(link =>
      isObject(link) && isNonEmptyString(link.label) && isNonEmptyString(link.url) && /^https:\/\//.test(link.url))
    if (!valid) {
      errors.push('"links" must be a list of { label, url } with https URLs')
    }
  }
  if (data.screenshots !== undefined) {
    const valid = Array.isArray(data.screenshots) && data.screenshots.every(shot =>
      isObject(shot) && isNonEmptyString(shot.src) && isNonEmptyString(shot.alt))
    if (!valid) {
      errors.push('"screenshots" must be a list of { src, alt } with descriptive alt text')
    }
  }
  if (data.published !== undefined && typeof data.published !== 'boolean') {
    errors.push('"published" must be true or false')
  }

  return errors
}

export function parseProject(slug: string, content: string): Project {
  const { data, content: markdown } = matter(content)
  const errors = validateProjectFrontmatter(slug, data)
  if (errors.length > 0) {
    throw new Error(`Invalid project "${slug}":\n- ${errors.join('\n- ')}`)
  }

  return {
    slug,
    frontmatter: {
      title: data.title,
      summary: data.summary,
      role: data.role,
      period: data.period,
      tags: data.tags ?? [],
      links: data.links ?? [],
      screenshots: data.screenshots ?? [],
      published: data.published ?? false
    },
    html: marked(markdown, { gfm: true, async: false })
  }
}

/** Published projects, newest period first. Invalid files fail loudly so they are caught before deployment. */
export function getPublishedProjects(): Project[] {
  const modules = import.meta.glob('../projects/*.md', {
    query: '?raw',
    import: 'default',
    eager: true
  }) as Record<string, string>

  return Object.entries(modules)
    .map(([path, content]) => parseProject(path.replace('../projects/', '').replace(/\.md$/, ''), content))
    .filter(project => project.frontmatter.published)
    .sort((a, b) => b.frontmatter.period.localeCompare(a.frontmatter.period))
}
