<template>
  <header class="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
    <nav class="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4 sm:px-6" aria-label="Main">
      <router-link to="/" class="font-semibold text-gray-900 hover:text-primary-700">
        {{ siteConfig.author }}
      </router-link>
      <ul class="flex items-center gap-1 text-sm sm:gap-2 sm:text-base">
        <li v-for="link in links" :key="link.to">
          <router-link
            :to="link.to"
            class="rounded-md px-3 py-2 transition-colors"
            :class="isActive(link) ? 'font-medium text-primary-700' : 'text-gray-600 hover:text-gray-900'"
            :aria-current="isActive(link) ? 'page' : undefined"
          >
            {{ link.label }}
          </router-link>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { siteConfig } from '../../site.config'

interface NavLink {
  label: string
  to: string
  match: RegExp
}

const route = useRoute()

const links: NavLink[] = [
  { label: 'Blog', to: '/blog', match: /^\/(blog|post)(\/|$)/ },
  { label: 'About', to: '/about', match: /^\/about(\/|$)/ }
]

const isActive = (link: NavLink) => link.match.test(route.path)
</script>