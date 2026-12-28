import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { Buffer } from 'buffer'
import { sitemapPlugin } from './plugins/vite-plugin-sitemap.ts'
import rssPlugin from './plugins/vite-plugin-rss.ts'
import { seoPlugin } from './plugins/vite-plugin-seo.ts'
import { siteConfig } from './site.config.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    seoPlugin(),
    sitemapPlugin({ hostname: siteConfig.hostname }),
    rssPlugin({ hostname: siteConfig.hostname })
  ],
  define: {
    'global': {},
  },
  resolve: {
    alias: {
      'buffer': 'buffer',
    }
  },
  optimizeDeps: {
    include: ['buffer'],
    rolldownOptions: {
      transform: {
        define: {
          global: 'globalThis'
        }
      }
    }
  },
  build: {
    // Production optimizations
    target: 'es2020',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.debug']
      }
    },
    rolldownOptions: {
      output: {
        codeSplitting: {
          includeDependenciesRecursively: false,
          groups: [
            { name: 'vue-vendor', test: /[\\/]node_modules[\\/](?:vue|vue-router|@vue)[\\/]/ },
            { name: 'markdown', test: /[\\/]node_modules[\\/](?:marked|gray-matter)[\\/]/ },
            { name: 'syntax', test: /[\\/]node_modules[\\/](?:highlight\.js|mermaid)[\\/]/, entriesAware: true }
          ]
        }
      }
    },
    // Enable gzip compression hints
    reportCompressedSize: true,
    // Chunk size warning limit
    chunkSizeWarningLimit: 1000
  }
})
