<template>
  <div class="page-wide">
    <header class="mb-8">
      <span class="chip mb-3">Development only</span>
      <h1 class="page-title">OG Image Preview</h1>
      <p class="mt-2 text-base text-gray-600 sm:text-lg">
        Open Graph images shown when pages are shared (1200 × 630 px).
      </p>
    </header>

    <!-- Static page images -->
    <section class="surface mb-10 sm:mb-8">
      <h2 class="section-title mb-5">Page images</h2>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <figure v-for="image in staticImages" :key="image.src">
          <img :src="image.src" :alt="`OG image for ${image.label}`" class="w-full rounded-lg border border-primary-100" />
          <figcaption class="mt-2 text-sm text-gray-600">
            {{ image.label }} · <code class="text-xs text-gray-500">{{ image.src }}</code>
          </figcaption>
        </figure>
      </div>
    </section>

    <!-- Generated post images -->
    <section class="surface mb-10 sm:mb-8">
      <h2 class="section-title mb-5">Latest posts</h2>
      <p v-if="posts.length === 0" class="text-gray-600">No posts yet. Post images are generated from each article's frontmatter.</p>
      <div v-else class="space-y-8">
        <article v-for="post in posts" :key="post.slug">
          <img
            :src="getPostOGImage(post)"
            :alt="`OG image for ${post.frontmatter.title}`"
            class="w-full rounded-lg border border-primary-100"
          />
          <h3 class="mt-3 font-semibold text-gray-900">{{ post.frontmatter.title }}</h3>
          <p class="mt-1 text-sm text-gray-600">{{ post.frontmatter.date }} · {{ post.frontmatter.tags.join(', ') }}</p>
        </article>
      </div>
    </section>

    <!-- Custom generator -->
    <section class="surface">
      <h2 class="section-title mb-5">Custom image</h2>
      <div class="grid gap-8 lg:grid-cols-2">
        <form class="space-y-4" @submit.prevent="generateCustomImage">
          <div>
            <label for="og-title" class="mb-1.5 block text-sm font-medium text-gray-700">Title</label>
            <input id="og-title" v-model="customTitle" type="text" class="og-field" placeholder="Enter a title…" />
          </div>
          <div>
            <label for="og-description" class="mb-1.5 block text-sm font-medium text-gray-700">Description</label>
            <textarea id="og-description" v-model="customDescription" rows="3" class="og-field" placeholder="Enter a description…"></textarea>
          </div>
          <div>
            <label for="og-tags" class="mb-1.5 block text-sm font-medium text-gray-700">Tags (comma-separated)</label>
            <input id="og-tags" v-model="customTags" type="text" class="og-field" placeholder="vue, typescript, tutorial" />
          </div>
          <button type="submit" class="btn-primary">Generate image</button>
        </form>
        <img
          v-if="customImageUrl"
          :src="customImageUrl"
          alt="Custom OG image preview"
          class="w-full self-start rounded-lg border border-primary-100"
        />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getAllPosts, type BlogPost } from '../utils/blog'
import { generateOGImage, generateBlogPostOGImage } from '../utils/ogImage'
import { siteConfig } from '../../site.config'

const posts = ref<BlogPost[]>([])
const customTitle = ref('Build a Modern Web App with Vue.js and TypeScript')
const customDescription = ref('Learn how to create a scalable, type-safe web application using Vue.js 3, TypeScript, and modern development practices.')
const customTags = ref('vue, typescript, web-development')
const customImageUrl = ref('')

const staticImages = [
  { label: 'Home', src: '/og-default.svg' },
  { label: 'Blog', src: '/og-blog.svg' },
  { label: 'About', src: '/og-about.svg' }
]

onMounted(async () => {
  // Get first 3 posts for preview
  const allPosts = await getAllPosts()
  posts.value = allPosts.slice(0, 3)
  
  // Generate initial custom image
  generateCustomImage()
})

function getPostOGImage(post: BlogPost): string {
  return generateBlogPostOGImage(post)
}

function generateCustomImage() {
  const tags = customTags.value.split(',').map(tag => tag.trim()).filter(tag => tag)
  
  customImageUrl.value = generateOGImage({
    title: customTitle.value,
    description: customDescription.value,
    author: siteConfig.author,
    date: new Date().toISOString(),
    tags
  })
}
</script>

<style scoped>
@reference "../style.css";

.og-field {
  @apply w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base outline-none transition-colors focus:border-primary-400 focus:ring-1 focus:ring-primary-500 sm:text-sm;
}
</style>
