<template>
  <div class="relative flex flex-1 bg-white sm:items-center sm:bg-transparent">
    <!-- Particles background (desktop and tablet only) -->
    <div id="particles-js" class="absolute inset-0 hidden sm:block" aria-hidden="true"></div>

    <div class="relative z-10 mx-auto w-full max-w-5xl sm:px-6 sm:py-16">
      <section class="bg-white px-4 py-8 sm:rounded-xl sm:border sm:border-primary-100 sm:shadow-sm sm:px-12 sm:py-14 lg:px-16 lg:py-16">
        <p class="text-base font-medium text-primary-700 sm:text-lg">Hi, I'm</p>
        <h1 class="mt-1 bg-gradient-to-r from-primary-700 to-secondary-700 bg-clip-text pb-1 text-4xl font-bold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
          {{ siteConfig.author }}
        </h1>
        <p class="mt-6 text-lg leading-relaxed text-gray-700 sm:text-xl">
          I'm a Software Engineer currently based in <span class="font-semibold text-primary-700">Paris, France</span>.
          I mostly work on scalable systems and developer tools, with a little passion for the .NET ecosystem.
          I've also spent some time raging on JavaScript quirks and promoting TypeScript supremacy.
          On my blog, I write about software engineering, technology, and all the good stuff — hopefully you'll find my posts interesting.
        </p>
        <p class="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
          When I'm not coding, which is actually very often, you'll find me solo traveling, exploring museums, reading books, watching cycling races and football games,
          or diving into whichever passion I have at the moment.
        </p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <router-link to="/blog" class="btn-primary">
            Read my blog
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
            </svg>
          </router-link>
          <router-link to="/about" class="btn-secondary">About me</router-link>
        </div>

        <ul class="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-primary-100 pt-6 text-sm text-gray-600 sm:text-base">
          <li v-for="link in socialLinks" :key="link.label">
            <a :href="link.href" target="_blank" rel="me noopener noreferrer" class="inline-flex items-center gap-2 hover:text-primary-700">
              <svg class="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path :d="link.icon" /></svg>
              <span><span class="sr-only">{{ link.label }}: </span>{{ link.handle }}</span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useSeo } from '../composables/useSeo'
import { getOGImage } from '../utils/ogImage'
import { siteConfig } from '../../site.config.ts'

const route = useRoute()

const socialLinks = [
  { label: 'GitHub', handle: `@${siteConfig.social.github}`, href: `https://github.com/${siteConfig.social.github}`, icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' },
  { label: 'Bluesky', handle: `@${siteConfig.social.bluesky}`, href: `https://bsky.app/profile/${siteConfig.social.bluesky}`, icon: 'M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z' },
  { label: 'LinkedIn', handle: `/${siteConfig.social.linkedin}`, href: `https://www.linkedin.com/in/${siteConfig.social.linkedin}/`, icon: 'M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z' }
]

// SEO meta tags for home page
const seoMeta = computed(() => {
  const baseUrl = window.location.origin
  const currentUrl = `${baseUrl}${route.fullPath}`
  
  return {
    title: `${siteConfig.author} - Software Engineer`,
    description: 'Software Engineer based in Paris, France. Passionate about traveling, museums, astronomy, cycling, and chess. Explore my blog and projects.',
    keywords: [siteConfig.author, 'software engineer', 'Paris', 'vue.js', 'typescript', '.net', 'distributed systems'],
    author: siteConfig.author,
    url: currentUrl,
    image: getOGImage('home'),
    type: 'website' as const
  }
})

useSeo(seoMeta)

onMounted(() => {
  const particleColor = '#60a5fa' // primary-400
  
  const isSmallScreen = window.matchMedia('(max-width: 640px)').matches
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Particles are hidden on phones to keep the focus on the content
  if (!isSmallScreen && typeof (window as any).particlesJS !== 'undefined') {
    (window as any).particlesJS('particles-js', {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 900 } },
        color: { value: particleColor },
        shape: { type: 'circle' },
        opacity: { value: 0.4, random: false },
        size: { value: 3, random: true },
        line_linked: {
          enable: true,
          distance: 150,
          color: particleColor,
          opacity: 0.3,
          width: 1
        },
        move: {
          enable: !prefersReducedMotion,
          speed: 0.6,
          direction: 'none',
          random: false,
          straight: false,
          out_mode: 'out',
          bounce: false
        }
      },
      interactivity: {
        detect_on: 'window',
        events: {
          onhover: { enable: !prefersReducedMotion, mode: 'grab' },
          onclick: { enable: false, mode: 'push' },
          resize: true
        },
        modes: {
          grab: {
            distance: 160,
            line_linked: {
              opacity: 0.5
            }
          },
          bubble: {
            distance: 400,
            size: 40,
            duration: 2,
            opacity: 8,
            speed: 3
          },
          repulse: {
            distance: 100,
            duration: 0.4
          },
          push: {
            particles_nb: 4
          },
          remove: {
            particles_nb: 2
          }
        }
      },
      retina_detect: true
    })
  }
})
</script>


