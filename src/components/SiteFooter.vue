<template>
  <footer class="border-t border-gray-200 bg-white">
    <div class="mx-auto flex w-full max-w-5xl flex-col gap-2 px-4 py-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <p>© {{ year }} {{ siteConfig.author }}. Opinions are my own.</p>
      <ul class="flex gap-4">
        <li><router-link to="/privacy" class="hover:text-gray-900">Privacy</router-link></li>
        <li><a href="/rss.xml" class="hover:text-gray-900">RSS</a></li>
      </ul>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { siteConfig } from '../../site.config'

const year = new Date().getFullYear()
</script>