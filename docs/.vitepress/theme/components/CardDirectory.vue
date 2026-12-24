<script setup lang="ts">
import { computed, ref } from 'vue'
import catalog from '../../../../product/v2/icons.json'
import { groups } from '../../../card-types/directory'

const glyphs = new Map(
  catalog.icons.map(({ mdi, codepoint }) => [mdi, String.fromCodePoint(parseInt(codepoint, 16))] as const),
)

const query = ref('')
const showEntities = ref(false)
const search = ref<HTMLInputElement>()

function words(text: string) {
  return text.toLowerCase().replaceAll('wi-fi', 'wifi').split(/[^a-z0-9]+/).filter(Boolean)
}

const results = computed(() => {
  // Pasted entity IDs identify a domain, even when the device name is unique.
  const terms = words(query.value.trim().replace(/^([a-z_]+)\.[a-z0-9_]+$/i, '$1'))
  if (!terms.length) return groups
  return groups.map(({ title, cards }) => ({
    title,
    cards: cards.filter(({ name, summary, target, keywords }) => {
      const fields = words([title, name, summary, target, keywords].join(' '))
      return terms.every(term => fields.some(field => field.startsWith(term)))
    }),
  })).filter(group => group.cards.length)
})

const count = computed(() => results.value.reduce((sum, group) => sum + group.cards.length, 0))

function clear() {
  query.value = ''
  search.value?.focus()
}
</script>

<template>
  <div class="card-directory">
    <div class="tools">
      <slot />
      <div class="filter">
        <span class="vpi-search" aria-hidden="true" />
        <input
          ref="search"
          v-model="query"
          type="search"
          aria-label="Filter cards by name, task or entity"
          placeholder="Filter by name, task or entity"
          autocomplete="off"
          spellcheck="false"
          @keydown.esc="clear"
        />
        <button v-if="query" type="button" aria-label="Clear filter" @click="clear">
          <span class="vpi-delete" aria-hidden="true" />
        </button>
      </div>
      <label>
        <input v-model="showEntities" type="checkbox" role="switch" />
        Show entities
      </label>
    </div>
    <div role="status" class="visually-hidden">{{ count }} matching {{ count === 1 ? 'guide' : 'guides' }}</div>
    <section v-for="group in results" :key="group.title">
      <h3>{{ group.title }}</h3>
      <div class="entries">
        <a v-for="card in group.cards" :key="card.href" :href="card.href">
          <span class="glyph" aria-hidden="true">{{ glyphs.get(card.icon) }}</span>
          <span class="description">
            <strong>{{ card.name }}</strong>
            <span>{{ card.summary }}</span>
            <span v-if="showEntities" class="target">{{ card.target }}</span>
          </span>
          <span class="vpi-chevron-right" aria-hidden="true" />
        </a>
      </div>
    </section>
    <p v-if="!count">No matching cards. <button type="button" @click="clear">Show all cards</button></p>
  </div>
</template>

<style scoped>
@font-face {
  font-family: 'EspControl Icons';
  src: url('../../../../common/assets/fonts/espcontrol-icons.ttf') format('truetype');
  font-display: block;
}

:global(.VPDoc .content-container:has(.card-directory)) {
  max-width: 856px;
}

.card-directory {
  margin: 22px 0 28px;
}

.tools,
.filter,
.filter button,
label {
  display: flex;
  align-items: center;
}

.tools {
  gap: 20px;
}

.tools :deep(h2) {
  margin: 0;
  padding: 0;
  border: 0;
  white-space: nowrap;
}

.filter {
  flex: 1;
  min-width: 0;
  height: 44px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  color: var(--vp-c-text-2);
  padding-left: 14px;
  gap: 10px;
}

.filter input {
  min-width: 0;
  flex: 1;
  height: 100%;
  font-size: 14px;
  color: var(--vp-c-text-1);
  outline: none;
}

.filter input::-webkit-search-cancel-button {
  display: none;
}

.filter input::placeholder {
  color: var(--vp-c-text-2);
}

.filter button {
  justify-content: center;
  width: 42px;
  height: 100%;
}

.filter:focus-within,
label input:focus-visible,
.entries a:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

label {
  gap: 9px;
  font-size: 14px;
  font-weight: 500;
  min-height: 40px;
  cursor: pointer;
}

label input {
  margin: 0;
  appearance: none;
  width: 34px;
  height: 20px;
  border-radius: 12px;
  background: var(--vp-c-text-3);
  cursor: pointer;
}

label input::before {
  content: '';
  display: block;
  margin: 3px;
  background: white;
  width: 14px;
  height: 14px;
  border-radius: 50%;
}

label input:checked {
  background: var(--vp-c-brand-3);
}

label input:checked::before {
  transform: translateX(14px);
}

.card-directory h3 {
  margin: 24px 0 4px;
  font-size: 20px;
}

.entries {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 305px), 1fr));
  gap: 0 28px;
}

.entries a {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 14px 0;
  border-bottom: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  font-size: 14px;
  font-weight: 400;
  line-height: 1.45;
  text-decoration: none;
}

.description {
  display: grid;
  flex: 1;
  gap: 2px;
}

.description strong {
  font-size: 16px;
}

.glyph {
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  font: 24px/1 'EspControl Icons';
  color: var(--vp-c-brand-1);
  background: var(--chapter-bg);
}

.target {
  margin-top: 3px;
  font-size: 13px;
  color: var(--vp-c-brand-1);
}

.entries a:is(:hover, :focus-visible) :is(strong, .vpi-chevron-right) {
  color: var(--vp-c-brand-1);
}

.entries a:is(:hover, :focus-visible) .glyph {
  color: white;
  background: var(--vp-c-brand-3);
}

.card-directory p button {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
}

@media (max-width: 600px) {
  .tools {
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 10px;
  }

  .tools :deep(h2) {
    font-size: 19px;
  }

  label {
    font-size: 13px;
    gap: 6px;
  }

  .filter {
    order: 1;
    flex-basis: 100%;
  }

  .filter input {
    font-size: 16px;
  }

  .card-directory h3 {
    margin-top: 20px;
    font-size: 18px;
  }
}
</style>
