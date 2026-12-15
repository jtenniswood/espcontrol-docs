<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { useData, type DefaultTheme } from 'vitepress'
import { useSidebar } from 'vitepress/theme'

const { page, frontmatter } = useData()
const { sidebar } = useSidebar()
const outline = ref<HTMLDetailsElement>()

const chapter = computed(() => {
  const path = ('/' + page.value.relativePath).replace(/\.md$/, '').replace(/\/index$/, '/')
  const matches = (item: DefaultTheme.SidebarItem): boolean =>
    item.link === path || !!item.items?.some(matches)
  return sidebar.value.find(matches)
})

const chapterIndex = computed(() => {
  const first = chapter.value?.items?.[0]?.link
  return first !== '/' && first?.endsWith('/') ? first : undefined
})

// Wait for VitePress to expand the current sidebar group. Only move the
// sidebar, so direct links to sections retain their document scroll position.
onMounted(async () => {
  await nextTick()
  const rail = document.querySelector('.VPSidebar')
  const active = rail?.querySelector('.is-active > .item')
  if (!rail || !active) return
  const { top, bottom, height } = active.getBoundingClientRect()
  const bounds = rail.getBoundingClientRect()
  if (top < bounds.top + parseFloat(getComputedStyle(rail).paddingTop) || bottom > bounds.bottom) {
    rail.scrollTop += top - bounds.top - (bounds.height - height) / 2
  }
})

const sections = computed(() => (frontmatter.value.outline === false ? [] : page.value.headers))
const includeSubsections = computed(() => frontmatter.value.outline?.[1] === 3)

function closeOutline() {
  if (outline.value) outline.value.open = false
}
</script>

<template>
  <header class="doc-chapter">
    <nav aria-label="Breadcrumb">
      <a href="/">Docs</a>
      <template v-if="chapter">
        <span class="vpi-chevron-right" aria-hidden="true" />
        <a v-if="chapterIndex" :href="chapterIndex">{{ chapter.text }}</a>
        <span v-else>{{ chapter.text }}</span>
      </template>
    </nav>
    <slot />
  </header>
  <details v-if="sections.length" ref="outline" class="doc-outline">
    <summary>
      <span class="vpi-layout-list" aria-hidden="true" />
      On this page
      <span class="vpi-chevron-down" aria-hidden="true" />
    </summary>
    <nav aria-label="On this page">
      <template v-for="section in sections" :key="section.link">
        <a :href="section.link" @click="closeOutline">{{ section.title }}</a>
        <template v-if="includeSubsections">
          <a
            v-for="sub in section.children"
            :key="sub.link"
            :href="sub.link"
            class="subsection"
            @click="closeOutline"
            >{{ sub.title }}</a
          >
        </template>
      </template>
    </nav>
  </details>
</template>
