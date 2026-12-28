import { onMounted, onUnmounted, toValue, watch, type MaybeRef } from 'vue'
import { getSeoHeadTags, type SeoMetadata } from '../utils/seo'

export function useSeo(metadata: MaybeRef<SeoMetadata | null>) {
  const originalTitle = document.title
  let elements: HTMLElement[] = []
  let structuredData: HTMLScriptElement | undefined

  function updateSeo() {
    const seo = toValue(metadata)
    if (!seo) return

    document.title = seo.title
    // Replace the initial HTML's tags as well as tags from previous client-side updates.
    document.head.querySelectorAll('[data-page-seo]').forEach(element => element.remove())
    elements = getSeoHeadTags(seo).map(({ tag, attributes }) => {
      const element = document.createElement(tag)
      for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value)
      element.setAttribute('data-page-seo', '')
      document.head.append(element)
      return element
    })
  }

  function addStructuredData(data: Record<string, unknown> | null) {
    if (!data) {
      structuredData?.remove()
      structuredData = undefined
      return
    }

    if (!structuredData) {
      structuredData = document.createElement('script')
      structuredData.type = 'application/ld+json'
      structuredData.id = 'structured-data'
      document.head.append(structuredData)
    }
    structuredData.textContent = JSON.stringify(data)
  }

  onMounted(updateSeo)
  watch(() => toValue(metadata), updateSeo)
  onUnmounted(() => {
    document.title = originalTitle
    elements.forEach(element => element.remove())
    structuredData?.remove()
  })

  return { addStructuredData }
}
