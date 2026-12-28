<template>
  <div class="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100 relative overflow-hidden">
    <!-- Particles Background -->
    <div id="particles-js" class="absolute inset-0"></div>
    
    <!-- Content -->
    <div class="relative z-10 min-h-screen flex items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
      <div class="max-w-5xl w-full">
        <!-- Main Card -->
        <div class="bg-white/70 backdrop-blur-sm rounded-2xl shadow-md px-6 py-10 sm:p-12 lg:px-16 lg:py-16 border border-primary-100">
          <div class="mb-8">
            <p class="text-xl sm:text-2xl text-primary-400 mb-2">Hi, I'm</p>
            <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-6">
              {{ siteConfig.author }}
            </h1>
            <p class="text-lg sm:text-xl text-gray-600 leading-relaxed mb-6">
              I'm a Software Engineer currently based in <span class="text-primary-600 font-semibold">Paris, France</span>.
              I mostly work on scalable systems and developer tools, with a little passion for the .NET ecosystem.
              I've also spent some time raging on JavaScript quirks and promoting TypeScript supremacy.
              On my blog, I write about software engineering, technology, and all the good stuff — hopefully you'll find my posts interesting.
            </p>
            <p class="text-base sm:text-lg text-gray-600 leading-relaxed mb-6">
              When I'm not coding, which is actually very often, you'll find me solo traveling, exploring museums, reading books, watching cycling races and football games, 
              or diving into whichever passion I have at the moment.
            </p>
            <div class="mb-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <router-link 
                to="/blog"
                class="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-medium rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-colors duration-200 shadow-sm"
              >
                <span>Read My Blog</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </router-link>
              
              <router-link 
                to="/about"
                class="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-white/80 text-primary-600 font-medium rounded-xl hover:bg-white border-2 border-primary-200 hover:border-primary-600 transition-colors duration-200 shadow-sm"
              >
                <span>About Me</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
              </router-link>
            </div>
          </div>

          <!-- Divider -->
          <div class="border-t border-primary-200 my-8"></div>

          <!-- Social Links -->
          <div class="flex flex-wrap gap-3">
            <a :href="`https://github.com/${siteConfig.social.github}`" target="_blank" rel="noopener noreferrer"
              class="inline-flex items-center space-x-2 px-4 py-2 bg-white/50 border-2 border-primary-200 rounded-xl hover:border-gray-900 hover:bg-white transition-colors duration-200 shadow-sm group">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="fill-current h-5 w-5 text-gray-700 group-hover:text-gray-900 transition-colors">
                <title>GitHub</title>
                <path
                  d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span class="text-gray-700 font-medium group-hover:text-gray-900 transition-colors">@{{ siteConfig.social.github }}</span>
            </a>
            
            <!--
            <a :href="`https://x.com/${siteConfig.social.twitter}`" target="_blank" rel="noopener noreferrer"
              class="inline-flex items-center space-x-2 px-4 py-2 bg-white/50 border-2 border-primary-200 rounded-xl hover:border-black hover:bg-white transition-colors duration-200 shadow-sm group">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="fill-current h-5 w-5 text-gray-700 group-hover:text-black transition-colors">
                <title>X (formerly Twitter)</title>
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              <span class="text-gray-700 font-medium group-hover:text-black transition-colors">@{{ siteConfig.social.twitter }}</span>
            </a>
            -->
            
            <a :href="`https://bsky.app/profile/${siteConfig.social.bluesky}`" target="_blank" rel="noopener noreferrer"
              class="inline-flex items-center space-x-2 px-4 py-2 bg-white/50 border-2 border-primary-200 rounded-xl hover:border-blue-500 hover:bg-white transition-colors duration-200 shadow-sm group">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="fill-current h-5 w-5 text-blue-500 group-hover:text-blue-600 transition-colors">
                <title>Bluesky</title>
                <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"/>
              </svg>
              <span class="text-gray-700 font-medium group-hover:text-blue-600 transition-colors">@{{ siteConfig.social.bluesky }}</span>
            </a>
            
            <a :href="`https://www.linkedin.com/in/${siteConfig.social.linkedin}/`" target="_blank" rel="noopener noreferrer"
              class="inline-flex items-center space-x-2 px-4 py-2 bg-white/50 border-2 border-primary-200 rounded-xl hover:border-primary-600 hover:bg-white transition-colors duration-200 shadow-sm group">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="fill-current h-5 w-5 text-primary-500 group-hover:text-primary-600 transition-colors">
                <title>LinkedIn</title>
                <path
                  d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
              </svg>
              <span class="text-gray-700 font-medium group-hover:text-primary-600 transition-colors">/{{ siteConfig.social.linkedin }}</span>
            </a>
          </div>
        </div>
      </div>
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
  // Get primary-500 color from CSS variable
  const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--color-primary-500').trim() || '#3b82f6'
  
  const isSmallScreen = window.matchMedia('(max-width: 640px)').matches
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Initialize particles.js if available
  if (typeof (window as any).particlesJS !== 'undefined') {
    (window as any).particlesJS('particles-js', {
      particles: {
        number: { value: isSmallScreen ? 35 : 70, density: { enable: true, value_area: 900 } },
        color: { value: primaryColor },
        shape: { type: 'circle' },
        opacity: { value: 0.4, random: false },
        size: { value: 3, random: true },
        line_linked: {
          enable: true,
          distance: 150,
          color: primaryColor,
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
          onhover: { enable: !isSmallScreen && !prefersReducedMotion, mode: 'grab' },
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


