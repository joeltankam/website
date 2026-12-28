import { existsSync, globSync, readFileSync } from 'node:fs'
import { basename, dirname, resolve } from 'node:path'
import { marked } from 'marked'
import { parse } from 'vue/compiler-sfc'

const generatedPaths = new Set(['/rss.xml', '/atom.xml', '/sitemap.xml'])
const router = readFileSync('src/router/index.ts', 'utf8')
const routes = new Set([...router.matchAll(/^\s*path:\s*['"]([^'":]+)['"]/gm)].map(match => match[1]))
const inputs = globSync(['*.md', 'docs/**/*.md', 'src/posts/**/*.md', 'src/**/*.vue', 'index.html'])
const external = new Map()
let broken = 0
let unverified = 0

function report(file, url, reason, uncertain = false) {
  if (uncertain) unverified++
  else broken++
  console.warn(`${uncertain ? 'Unverified' : 'Broken'}: ${file}: ${url} (${reason})`)
}

function* links(node) {
  for (const prop of node.props ?? []) {
    if (prop.value && ['href', 'src', 'to'].includes(prop.name)) yield prop.value.content
  }
  for (const child of node.children ?? []) yield* links(child)
}

for (const file of inputs) {
  const source = readFileSync(file, 'utf8')
  const markdown = file.endsWith('.md')
  const website = !markdown || file.split(/[\\/]/).slice(0, 2).join('/') === 'src/posts'
  const article = website && markdown ? `/post/${basename(file, '.md')}` : '/'
  const content = file.endsWith('.vue') ? source : `<template>${markdown ? marked.parse(source) : source}</template>`
  const ast = parse(content, { filename: file }).descriptor.template?.ast
  for (const url of new Set(ast ? links(ast) : [])) {
    if (!url || url.startsWith('#') || /^(mailto|tel|data):/i.test(url)) continue
    const address = URL.parse(url, `https://joeltankam.com${article}`)
    if (!address) {
      report(file, url, 'invalid URL')
      continue
    }
    if (/^(https?:)?\/\//i.test(url)) {
      if (['localhost', '127.0.0.1', '[::1]'].includes(address.hostname)) continue
      if (address.username || address.password) {
        report(file, '[redacted URL]', 'credentials in URL')
        continue
      }
      address.hash = ''
      const files = external.get(address.href) ?? new Set()
      files.add(file)
      external.set(address.href, files)
      continue
    }
    try {
      const pathname = decodeURI(address.pathname).replace(/\/$/, '') || '/'
      const post = /^\/post\/([^/]+)$/.exec(pathname)?.[1]
      const found = website
        ? routes.has(pathname) || generatedPaths.has(pathname) || existsSync(resolve(`public/.${pathname}`))
          || (pathname === '/src/main.ts' && existsSync('src/main.ts'))
          || (post && existsSync(resolve('src/posts', `${post}.md`)))
        : existsSync(resolve(dirname(file), decodeURIComponent(url.split(/[?#]/, 1)[0])))
      if (!found) report(file, url, 'local target not found')
    } catch (error) {
      if (!(error instanceof URIError)) throw error
      report(file, url, 'invalid URL encoding')
    }
  }
}

const destinations = [...external]
for (let start = 0; start < destinations.length; start += 6) {
  await Promise.all(destinations.slice(start, start + 6).map(async ([url, files]) => {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(8000) })
      await response.body?.cancel()
      if (!response.ok) {
        const uncertain = [401, 403, 408, 429].includes(response.status) || response.status >= 500
        for (const file of files) report(file, url, `HTTP ${response.status}`, uncertain)
      }
    } catch (error) {
      for (const file of files) report(file, url, error.cause?.code ?? error.message, true)
    }
  }))
}

console.log(`${inputs.length} files, ${external.size} external URLs, ${broken} broken, ${unverified} unverified`)
if (broken) process.exitCode = 1
