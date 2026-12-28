<template>
  <div class="flex-1">

    <!-- Main Content -->
    <div class="page-wide">
      <!-- Hero Section -->
      <div class="surface mb-10 sm:mb-8">
        <h1 class="page-title mb-6">
          About Me
        </h1>
        
        <div class="flow-root space-y-4 text-base sm:text-lg text-gray-700 leading-relaxed">
          <!-- Profile Picture - floated left -->
          <img 
            src="/assets/images/me.jpg" 
            :alt="`${siteConfig.author} - Software Engineer based in Paris, France`"
            loading="lazy"
            @click="showZoomedImage = true"
            class="mx-auto mb-6 block w-56 h-56 sm:float-left sm:mx-0 sm:mr-6 sm:mb-4 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-xl object-cover border border-gray-200 cursor-pointer transition-transform duration-200"
          />
          
          <p>
            Hi, I'm <span class="font-semibold text-gray-900">{{ siteConfig.author }}</span>, a software engineer who has been passionate about technology since a young age.
            Born in Cameroon, I left at 14 to study in Morocco, where I spent several years discovering the culture, and the years after that regretting never learning Arabic properly (actually, <a href="https://en.wikipedia.org/wiki/Moroccan_Arabic" target="_blank" rel="noopener noreferrer" class="italic text-primary-700 underline hover:text-primary-800">Darija</a>).
          </p>
          <p>
            These days I live around Paris, and I'm still amazed by the architecture and cultural richness of the city.
            I spend a shameful amount of time doomscrolling, but from time to time you might find me reading, following whichever sport has my attention at the moment, pretending I'll remember the documentaries I watch, or trying to be less terrible at chess.
          </p>
          <p>
            I'm a big fan of solo traveling, often planning trips around museums, galleries, and wandering around new places.
            I couldn't tell you which artist painted what, but there's something nice about standing in front of a beautiful artwork.
            I also took theater classes for a while; it was supposed to teach me about communication and presence. The result? Not sure, but it was fun.
          </p>
          <p>
            Professionally, I mostly build scalable systems and developer tools.
            I've written code in quite a few languages over the years: Pascal (good old days), JavaScript (jQuery remains the pinnacle of web development), PHP (not many better duos than MySQL and phpMyAdmin), Python (no comment), Java (the inferior C#), and these days mostly the .NET ecosystem.
          </p>
        </div>
      </div>

      <!-- Contact -->
      <div class="surface mb-10 sm:mb-8">
        <h2 class="section-title mb-5">Let's Connect</h2>
        
        <p class="text-gray-600 mb-6">
          I'm always interested in hearing about new opportunities, collaborating on interesting projects, or discussing technology and software engineering. Feel free to reach out!
        </p>

        <div class="flex flex-wrap gap-3">
          <a :href="`https://github.com/${siteConfig.social.github}`" target="_blank" rel="noopener noreferrer" class="btn-social bg-[#24292f] hover:bg-[#1b1f23]">
            <svg class="w-5 h-5" fill="currentColor" aria-hidden="true" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            GitHub
          </a>

          <a :href="`https://linkedin.com/in/${siteConfig.social.linkedin}`" target="_blank" rel="noopener noreferrer" class="btn-social bg-[#0a66c2] hover:bg-[#004182]">
            <svg class="w-5 h-5" fill="currentColor" aria-hidden="true" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            LinkedIn
          </a>

          <!--
          <a :href="`https://x.com/${siteConfig.social.twitter}`" target="_blank" rel="noopener noreferrer" class="btn-social bg-black hover:bg-gray-800">
            <svg class="w-5 h-5" fill="currentColor" aria-hidden="true" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            X
          </a>
          -->

          <a :href="`https://bsky.app/profile/${siteConfig.social.bluesky}`" target="_blank" rel="noopener noreferrer" class="btn-social bg-[#0085ff] hover:bg-[#0070d6]">
            <svg class="w-5 h-5" fill="currentColor" aria-hidden="true" viewBox="0 0 24 24">
              <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"/>
            </svg>
            Bluesky
          </a>
        </div>

        <div class="mt-8 pt-8 border-t border-gray-200">
          <h3 class="text-lg font-semibold text-gray-900 mb-3">Languages</h3>
          <div class="flex flex-wrap gap-x-6 gap-y-2">
            <div>
              <span class="font-medium text-gray-700">French:</span>
              <span class="text-gray-900 ml-2">Native</span>
            </div>
            <div>
              <span class="font-medium text-gray-700">English:</span>
              <span class="text-gray-900 ml-2">Fluent</span><em class="text-gray-600 ml-1">(I think)</em>
            </div>
          </div>
        </div>
      </div>

      <!-- Skills & Technologies -->
      <details class="collapsible surface mb-6 border-t border-gray-200 pt-6 sm:pt-8">
        <summary class="flex cursor-pointer items-center justify-between gap-4">
          <h2 class="section-title">Skills &amp; Technologies</h2>
          <svg class="chevron h-5 w-5 flex-shrink-0 text-primary-700 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </summary>
        <div class="mt-5">
        
        <div class="space-y-4">
          <div>
            <h3 class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Proficient With</h3>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 bg-white text-gray-800 rounded-md text-sm font-medium border border-gray-300">.NET Ecosystem</span>
              <span class="px-3 py-1 bg-white text-gray-800 rounded-md text-sm font-medium border border-gray-300">Software Architecture</span>
              <span class="px-3 py-1 bg-white text-gray-800 rounded-md text-sm font-medium border border-gray-300">DevOps</span>
              <span class="px-3 py-1 bg-white text-gray-800 rounded-md text-sm font-medium border border-gray-300">Distributed Systems</span>
            </div>
          </div>

          <div>
            <h3 class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Familiar With</h3>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm">Cloud Platforms</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm">Monitoring and Observability</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm">Infrastructure as Code</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm">QA & Release Management</span>
            </div>
          </div>

          <div>
            <h3 class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Experience With</h3>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm">Database Management</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm">JavaScript/TypeScript Ecosystem</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm">HTML5/CSS3</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm">UI/UX</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm">Java</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-md text-sm">Python</span>
            </div>
          </div>
        </div>
        </div>
      </details>

      <!-- Experience -->
      <details class="collapsible surface mb-6 border-t border-gray-200 pt-6 sm:pt-8">
        <summary class="flex cursor-pointer items-center justify-between gap-4">
          <h2 class="section-title">Professional Experience</h2>
          <svg class="chevron h-5 w-5 flex-shrink-0 text-primary-700 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </summary>
        <div class="mt-5">
        
        <div class="space-y-6">
          <!-- Current Role -->
          <div class="border-l-2 border-primary-700 pl-4 sm:pl-6">
            <h3 class="text-lg font-semibold text-gray-900">R&D Software Engineer</h3>
            <p class="text-gray-600 text-sm sm:text-base font-medium mb-3">Société Générale CIB • Jan 2024 - Present • Paris, France</p>
            <p class="text-gray-700 leading-relaxed mb-4">
              Building a multi-cloud system to provide real-time market data. Maintaining and improving microservices, designing and implementing new architecture, managing CI/CD pipelines, stakeholder management, and providing technical and functional support for clients.
            </p>
            <div class="grid md:grid-cols-2 gap-3 text-sm text-gray-600">
              <div class="flex items-start">
                <svg class="w-5 h-5 text-gray-400 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span>Maintaining and improving microservices</span>
              </div>
              <div class="flex items-start">
                <svg class="w-5 h-5 text-gray-400 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span>Designing and implementing new architecture</span>
              </div>
              <div class="flex items-start">
                <svg class="w-5 h-5 text-gray-400 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span>Responsible for CI/CD pipelines</span>
              </div>
              <div class="flex items-start">
                <svg class="w-5 h-5 text-gray-400 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span>Stakeholder management</span>
              </div>
              <div class="flex items-start">
                <svg class="w-5 h-5 text-gray-400 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span>Technical & functional support for clients</span>
              </div>
            </div>
          </div>

          <!-- 2018-2023 Role -->
          <div class="border-l-2 border-gray-300 pl-4 sm:pl-6">
            <h3 class="text-lg font-semibold text-gray-900">R&D Software Engineer</h3>
            <p class="text-gray-600 text-sm sm:text-base font-medium mb-2">Société Générale CIB • Aug 2018 - Dec 2023 • Casablanca, Morocco - Paris, France</p>
            <p class="text-gray-700 text-sm">
              Led .NET Core migration in a vast ecosystem. Project manager and technical lead, developed CI/CD and efficiency tools, speaker on various .NET in-depth topics, mentorship and new technology monitoring.
            </p>
          </div>
        </div>
        </div>
      </details>

    </div>
    
    <!-- Zoom Modal -->
    <div 
      v-if="showZoomedImage"
      @click="showZoomedImage = false"
      class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 cursor-zoom-out"
    >
      <img 
        src="/assets/images/me.jpg" 
        :alt="`${siteConfig.author} - Software Engineer based in Paris, France`"
        loading="eager"
        class="max-w-full max-h-full rounded-lg"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useSeo } from '../composables/useSeo'
import { getOGImage } from '../utils/ogImage'
import { siteConfig } from '../../site.config.ts'

const route = useRoute()

// Zoom modal state
const showZoomedImage = ref(false)

// Calculate years of experience from August 2018 to now
const yearsOfExperience = computed(() => {
  const startDate = new Date('2018-08-01')
  const now = new Date()
  const years = (now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25)
  return Math.floor(years)
})


// SEO meta tags for about page
const seoMeta = computed(() => {
  const baseUrl = window.location.origin
  const currentUrl = `${baseUrl}${route.fullPath}`
  
  return {
    title: `About | ${siteConfig.author} - Software Engineer`,
    description: `Software Engineer with ${yearsOfExperience.value}+ years of experience in distributed systems, cloud architecture, and software development. Specializing in .NET, microservices, and real-time data processing.`,
    keywords: ['about', siteConfig.author, 'software engineer', 'distributed systems', '.NET', 'cloud architecture', 'Paris', 'resume', 'CV'],
    author: siteConfig.author,
    url: currentUrl,
    image: getOGImage('about'),
    type: 'website' as const
  }
})

useSeo(seoMeta)
</script>

<style scoped>
@reference "../style.css";

.btn-social {
  @apply inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500;
}

.collapsible summary {
  list-style: none;
}

.collapsible summary::-webkit-details-marker {
  display: none;
}

.collapsible[open] .chevron {
  transform: rotate(180deg);
}
</style>
