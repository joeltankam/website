<template>
  <div class="flex-1">

    <!-- Loading State -->
    <div v-if="loading" class="page py-16 text-center">
      <div class="relative">
        <div class="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-primary-600 mx-auto"></div>
        <div class="absolute inset-0 rounded-full h-16 w-16 border-4 border-transparent border-t-primary-400 animate-pulse mx-auto"></div>
      </div>
      <p class="text-primary-700 mt-6 text-lg font-medium">Loading article...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="!post" class="page py-16 text-center">
      <div class="surface sm:p-12">
        <div class="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg class="w-7 h-7 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
          </svg>
        </div>
        <h1 class="text-2xl font-semibold text-gray-900 mb-2 sm:text-3xl">Article Not Found</h1>
        <p class="text-gray-600 max-w-md mx-auto">
          The requested blog post could not be found. It may have been moved or deleted.
        </p>
      </div>
    </div>

    <!-- Post Content -->
    <div v-else class="page-article" :class="hasToc ? 'lg:grid lg:max-w-7xl lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-10' : ''">
      <div class="min-w-0">
      <article 
        class="sm:overflow-hidden sm:rounded-xl sm:border sm:border-primary-100 sm:bg-white sm:shadow-sm"
        itemscope 
        itemtype="https://schema.org/BlogPosting"
      >
        <!-- Post Header -->
        <div class="pb-4 sm:px-8 sm:pt-8 lg:px-10 lg:pt-10 border-b border-gray-200">
          <div class="mb-6">
            <div class="flex items-center space-x-3 mb-4">
              <p class="text-sm text-gray-600">
                <time :datetime="post.frontmatter.date" itemprop="datePublished">
                  {{ formatDate(post.frontmatter.date) }}
                </time>
              </p>
              <span class="text-gray-400">•</span>
              <p class="text-sm text-gray-600">{{ calculateReadTime(post.html) }} min read</p>
            </div>
            
            <h1 
              class="text-3xl sm:text-4xl font-bold tracking-tight text-primary-900 mb-4 leading-tight"
              itemprop="headline"
            >
              {{ post.frontmatter.title }}
            </h1>
            <p 
              class="text-lg sm:text-xl text-gray-600 mb-6 leading-relaxed"
              itemprop="description"
            >
              {{ post.frontmatter.excerpt }}
            </p>
            
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="tag in post.frontmatter.tags" 
                :key="tag"
                class="chip"
                itemprop="keywords"
              >
                #{{ tag }}
              </span>
            </div>
            
            <!-- Hidden metadata for SEO -->
            <meta itemprop="author" :content="siteConfig.author">
            <meta itemprop="dateModified" :content="post.frontmatter.date">
            <link itemprop="mainEntityOfPage" :href="currentUrl">
          </div>
        </div>

        <!-- Post Content -->
        <div class="pt-6 pb-8 sm:px-8 lg:px-10 lg:pb-10">
          <!-- Table of contents (small screens): collapsed by default; a sidebar takes over from lg -->
          <details
            v-if="hasToc"
            ref="tocRef"
            class="toc mb-8 rounded-lg border border-primary-100 bg-primary-50/50 lg:hidden"
          >
            <summary class="flex cursor-pointer items-center justify-between gap-2 px-4 py-3 text-sm font-semibold text-primary-900">
              On this page
              <svg class="toc-chevron h-4 w-4 text-primary-700 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </summary>
            <nav aria-label="Table of contents" class="border-t border-primary-100 px-4 py-3">
              <ol class="space-y-1.5 text-sm">
                <li v-for="item in toc" :key="item.id" :class="item.level === 3 ? 'pl-4' : ''">
                  <a
                    :href="`#${item.id}`"
                    class="text-gray-700 hover:text-primary-700 hover:underline"
                    @click.prevent="scrollToHeading(item.id)"
                  >{{ item.text }}</a>
                </li>
              </ol>
            </nav>
          </details>

          <div 
            ref="contentRef"
            class="prose sm:prose-lg prose-primary max-w-none prose-headings:text-gray-800 prose-headings:mb-3 prose-p:text-gray-700 prose-p:leading-normal prose-p:mb-3 prose-a:text-primary-700 prose-strong:text-gray-800 prose-ul:my-3 prose-ol:my-3 prose-li:my-1 prose-code:text-gray-800 prose-code:bg-gray-100 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-pre:bg-gray-900 prose-pre:text-white prose-pre:overflow-x-auto prose-pre:my-4"
            v-html="post.html"
            itemprop="articleBody"
          ></div>
        </div>

        <!-- Social Media Sharing -->
        <div class="py-6 sm:px-8 lg:px-10 border-t border-gray-200">
          <div class="flex items-center justify-between">
            <p class="text-sm text-gray-500">Share this article:</p>
            
            <div class="flex gap-2">
              <button
                v-for="platform in socialPlatforms"
                :key="platform.name"
                @click="sharePost(platform.key)"
                :title="`Share on ${platform.name}`"
                class="p-2 rounded-lg border border-gray-300 text-gray-700 hover:border-gray-400 hover:text-gray-900 transition-colors"
                :aria-label="`Share on ${platform.name}`"
              >
                <div class="w-4 h-4 flex items-center justify-center">
                  <span v-html="platform.icon"></span>
                </div>
              </button>
            </div>
          </div>
        </div>

        <!-- Comments Section -->
        <div class="pb-8 sm:px-8 lg:px-10">
          <Comments theme="light" />
        </div>
      </article>

      <!-- Newsletter Signup -->
      <div class="mt-10">
        <Newsletter 
          title="Enjoyed this article?"
          description="Subscribe to get notified when I publish new posts."
        />
      </div>
      </div>

      <!-- Table of contents (large screens) -->
      <aside v-if="hasToc" class="hidden lg:block" aria-label="Table of contents">
        <nav class="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
          <p class="mb-3 text-xs font-semibold uppercase tracking-wider text-primary-900">On this page</p>
          <ol class="space-y-1 border-l border-primary-100 text-sm">
            <li v-for="item in toc" :key="item.id">
              <a
                :href="`#${item.id}`"
                class="-ml-px block border-l-2 py-1 transition-colors"
                :class="[
                  item.level === 3 ? 'pl-6' : 'pl-3',
                  activeId === item.id
                    ? 'border-primary-600 font-medium text-primary-700'
                    : 'border-transparent text-gray-600 hover:border-gray-300 hover:text-gray-900'
                ]"
                :aria-current="activeId === item.id ? 'location' : undefined"
                @click.prevent="scrollToHeading(item.id)"
              >{{ item.text }}</a>
            </li>
          </ol>
        </nav>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick, computed } from 'vue'
import { useRoute } from 'vue-router'
import { getPostBySlug, generateShareUrl, type BlogPost } from '../utils/blog'
import { useSeo } from '../composables/useSeo'
import { getOGImage } from '../utils/ogImage'
import { siteConfig } from '../../site.config.ts'
import Comments from '../components/Comments.vue'
import Newsletter from '../components/Newsletter.vue'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import python from 'highlight.js/lib/languages/python'
import bash from 'highlight.js/lib/languages/bash'
import css from 'highlight.js/lib/languages/css'
import html from 'highlight.js/lib/languages/xml'
import json from 'highlight.js/lib/languages/json'
import markdown from 'highlight.js/lib/languages/markdown'
import 'highlight.js/styles/github-dark.css'
import mermaid from 'mermaid'

// Initialize Mermaid with a light theme matching the site's palette
mermaid.initialize({ 
  startOnLoad: false,
  theme: 'base',
  themeVariables: {
    primaryColor: '#eff6ff',        // primary-50
    primaryTextColor: '#1f2937',
    primaryBorderColor: '#93c5fd',  // primary-300
    lineColor: '#6b7280',           // gray-500
    secondaryColor: '#eef2ff',      // secondary-50
    tertiaryColor: '#f9fafb',       // gray-50
    background: '#ffffff',
    mainBkg: '#eff6ff',             // primary-50
    secondBkg: '#f9fafb',           // gray-50
    textColor: '#1f2937',           // gray-800
    border1: '#93c5fd',             // primary-300
    border2: '#c7d2fe',             // secondary-200
    note: '#f9fafb',
    noteBkgColor: '#eff6ff',
    noteTextColor: '#1f2937',       // gray-800
    noteBorderColor: '#93c5fd',     // primary-300
    arrowheadColor: '#6b7280',
    fontFamily: 'ui-sans-serif, system-ui, sans-serif',
    fontSize: '18px'
  },
  securityLevel: 'loose',
  flowchart: {
    useMaxWidth: true,
    htmlLabels: true,
    curve: 'monotoneY',
    padding: 20
  }
})

// Register languages
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('python', python)
hljs.registerLanguage('bash', bash)
hljs.registerLanguage('css', css)
hljs.registerLanguage('html', html)
hljs.registerLanguage('xml', html)
hljs.registerLanguage('json', json)
hljs.registerLanguage('markdown', markdown)
// Add common aliases
hljs.registerLanguage('js', javascript)
hljs.registerLanguage('ts', typescript)
hljs.registerLanguage('vue', html) // Use html for vue files
hljs.registerLanguage('sh', bash)
hljs.registerLanguage('shell', bash)

interface Props {
  slug: string
}

const props = defineProps<Props>()

const route = useRoute()
const post = ref<BlogPost | null>(null)
const loading = ref(true)
const contentRef = ref<HTMLElement | null>(null)
const tocRef = ref<HTMLDetailsElement | null>(null)

interface TocItem {
  id: string
  text: string
  level: number
}

const toc = ref<TocItem[]>([])
const hasToc = computed(() => toc.value.length > 1)
const activeId = ref('')

const updateActiveHeading = () => {
  let current = toc.value[0]?.id ?? ''
  for (const item of toc.value) {
    const el = document.getElementById(item.id)
    if (el && el.getBoundingClientRect().top <= 120) current = item.id
    else break
  }
  activeId.value = current
}

// Computed current URL
const currentUrl = computed(() => {
  const baseUrl = window.location.origin
  return `${baseUrl}${route.fullPath}`
})

// SEO meta tags
const seoMeta = computed(() => {
  if (!post.value) return null
  
  return {
    title: `${post.value.frontmatter.title} | ${siteConfig.author}`,
    description: post.value.frontmatter.excerpt,
    keywords: post.value.frontmatter.tags,
    author: siteConfig.author,
    url: currentUrl.value,
    image: getOGImage('post', post.value),
    type: 'article' as const,
    publishedTime: new Date(post.value.frontmatter.date).toISOString(),
    tags: post.value.frontmatter.tags,
    section: 'Technology'
  }
})

// Apply SEO
const { addStructuredData } = useSeo(seoMeta)


const socialPlatforms = [
  {
    name: 'X',
    key: 'twitter',
    icon: '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
  },
  {
    name: 'Bluesky',
    key: 'bluesky',
    icon: '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"/></svg>'
  },
  {
    name: 'LinkedIn',
    key: 'linkedin',
    icon: '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>'
  }
]

const loadPost = async () => {
  loading.value = true
  try {
    post.value = await getPostBySlug(props.slug)
    
    // Add structured data for SEO
    if (post.value) {
      const baseUrl = window.location.origin
      
      addStructuredData({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.value.frontmatter.title,
        description: post.value.frontmatter.excerpt,
        author: {
          '@type': 'Person',
          name: siteConfig.author,
          url: baseUrl,
          sameAs: [
            `https://github.com/${siteConfig.social.github}`,
            `https://x.com/${siteConfig.social.twitter}`,
            `https://linkedin.com/in/${siteConfig.social.linkedin}`
          ]
        },
        datePublished: new Date(post.value.frontmatter.date).toISOString(),
        dateModified: new Date(post.value.frontmatter.date).toISOString(),
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': currentUrl.value
        },
        publisher: {
          '@type': 'Person',
          name: siteConfig.author,
          url: baseUrl
        },
        keywords: post.value.frontmatter.tags.join(', '),
        articleSection: 'Technology',
        wordCount: post.value.html.replace(/<[^>]*>/g, '').split(/\s+/).length,
        articleBody: post.value.html.replace(/<[^>]*>/g, '').substring(0, 500)
      })
    }
  } catch (error) {
    console.error('Error loading post:', error)
    post.value = null
  } finally {
    loading.value = false
  }
}

const applyHighlighting = () => {
  if (!contentRef.value) return
  
  contentRef.value.querySelectorAll('pre code').forEach((block) => {
    hljs.highlightElement(block as HTMLElement)
  })
}

const renderMermaidDiagrams = async () => {
  if (!contentRef.value) return
  
  const mermaidBlocks = contentRef.value.querySelectorAll('pre code.language-mermaid')
  
  for (let i = 0; i < mermaidBlocks.length; i++) {
    const block = mermaidBlocks[i]
    const pre = block.parentElement
    if (!pre) continue
    
    const code = block.textContent || ''
    const id = `mermaid-${Date.now()}-${i}`
    
    const container = document.createElement('div')
    container.className = 'mermaid-container my-8 w-full'
    container.innerHTML = `<div id="${id}" class="mermaid">${code}</div>`
    
    pre.replaceWith(container)
  }
  
  // Render all mermaid diagrams
  if (mermaidBlocks.length > 0) {
    try {
      await mermaid.run({
        querySelector: '.mermaid'
      })
    } catch (error) {
      console.error('Mermaid rendering error:', error)
    }
  }
}

const slugify = (text: string) =>
  text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'section'

const buildToc = () => {
  if (!contentRef.value) return
  const used = new Set<string>()
  toc.value = Array.from(contentRef.value.querySelectorAll<HTMLHeadingElement>('h2, h3')).map(heading => {
    let id = heading.id || slugify(heading.textContent || '')
    for (let n = 2; used.has(id); n++) id = `${heading.id || slugify(heading.textContent || '')}-${n}`
    used.add(id)
    heading.id = id
    return { id, text: heading.textContent?.trim() || '', level: Number(heading.tagName[1]) }
  })
}

const scrollToHeading = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.replaceState(history.state, '', `#${id}`)
  if (tocRef.value) tocRef.value.open = false
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const calculateReadTime = (html: string): number => {
  const wordsPerMinute = 200
  const words = html.replace(/<[^>]*>/g, '').split(/\s+/).length
  return Math.ceil(words / wordsPerMinute)
}

const sharePost = (platform: string) => {
  if (!post.value) return
  
  const shareUrl = generateShareUrl(platform, post.value)
  window.open(shareUrl, '_blank', 'width=600,height=400')
}

onMounted(() => {
  loadPost()
  window.addEventListener('scroll', updateActiveHeading, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', updateActiveHeading))
watch(() => props.slug, loadPost)

// Watch for post changes and apply highlighting
watch(post, async () => {
  if (post.value) {
    await nextTick()
    buildToc()
    applyHighlighting()
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
    await renderMermaidDiagrams()
    updateActiveHeading()
  }
})
</script>

<style scoped>
/* Keep headings clear of the sticky site header when jumped to */
.prose :deep(:is(h2, h3)) {
  scroll-margin-top: 5rem;
}

.toc summary {
  list-style: none;
}

.toc summary::-webkit-details-marker {
  display: none;
}

.toc[open] .toc-chevron {
  transform: rotate(180deg);
}

/* Override prose styles for code blocks */
.prose :deep(pre) {
  margin: 0;
  padding: 0;
  background: transparent;
}

.prose :deep(pre code) {
  display: block;
  margin: 1.5em 0;
  padding: 1.25rem;
  border-radius: 0.5rem;
  background: var(--color-gray-800) !important;
}

/* Mermaid diagram container */
.mermaid-container {
  width: 100%;
  overflow-x: auto;
}

.mermaid-container :deep(.mermaid) {
  background: transparent;
  display: flex;
  justify-content: center;
  width: 100%;
}

.mermaid-container :deep(svg) {
  max-width: 100%;
  width: 100%;
  height: auto;
}

/* Mermaid styling - rounded corners and bold text */
.mermaid-container :deep(.node rect),
.mermaid-container :deep(.node circle),
.mermaid-container :deep(.node ellipse),
.mermaid-container :deep(.node polygon) {
  rx: 8px;
  ry: 8px;
}

.mermaid-container :deep(.nodeLabel),
.mermaid-container :deep(.edgeLabel) {
  font-weight: 600;
  font-size: 16px;
}

.mermaid-container :deep(.label) {
  font-weight: 600;
}
</style>

