import { readdirSync, readFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
import matter from 'gray-matter'

export function readPostFrontmatter() {
  const directory = resolve(import.meta.dirname, '../src/posts')
  let files
  try {
    files = readdirSync(directory, { withFileTypes: true })
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') return []
    throw error
  }

  return files
    .filter(file => file.isFile() && file.name.endsWith('.md') && !file.name.startsWith('.'))
    .map(file => {
      const { data } = matter(readFileSync(join(directory, file.name), 'utf-8'))
      return { slug: file.name.slice(0, -3), data }
    })
}
