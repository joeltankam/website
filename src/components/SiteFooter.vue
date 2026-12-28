<template>
  <footer class="border-t border-primary-100 bg-white">
    <div class="mx-auto flex w-full max-w-5xl flex-col gap-2 px-4 py-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <p>© {{ year }} {{ siteConfig.author }}. Opinions are my own.</p>
      <ul class="flex gap-4">
        <li><router-link to="/privacy" class="hover:text-primary-700">Privacy</router-link></li>
        <li><a href="/rss.xml" class="hover:text-primary-700">RSS</a></li>
      </ul>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { siteConfig } from '../../site.config'

const year = new Date().getFullYear()
</script>