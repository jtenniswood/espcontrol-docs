<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { firmwareRepoApiUrl, firmwareRepoUrl } from '../espcontrol'

const props = defineProps<{ homepage?: boolean }>()
const stars = ref<number | null>(null)

const starLabel = computed(() => {
  if (props.homepage) return (stars.value ?? 1213).toLocaleString('en-GB')
  if (stars.value == null) return '...'
  return new Intl.NumberFormat('en', { notation: 'compact' }).format(stars.value)
})

onMounted(async () => {
  try {
    const response = await fetch(firmwareRepoApiUrl, {
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!response.ok) return
    const repo = (await response.json()) as { stargazers_count?: number }
    if (typeof repo.stargazers_count === 'number') {
      stars.value = repo.stargazers_count
    }
  } catch {
    stars.value = null
  }
})
</script>

<template>
  <a
    :class="homepage ? 'repo-stars' : 'github-stars'"
    :href="firmwareRepoUrl"
    target="_blank"
    rel="noopener"
    :aria-label="homepage ? 'EspControl on GitHub, ' + starLabel + ' stars' : 'Star EspControl on GitHub'"
    title="Star EspControl on GitHub"
  >
    <slot />
    <svg :class="{ 'github-stars__icon': !homepage }" aria-hidden="true" viewBox="0 0 24 24">
      <path
        d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z"
      />
    </svg>
    <span v-if="!homepage" class="github-stars__text">Star</span>
    <span :class="{ 'github-stars__count': !homepage }">{{ starLabel }}</span>
  </a>
</template>
