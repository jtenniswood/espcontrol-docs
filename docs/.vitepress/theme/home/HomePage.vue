<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import GitHubStars from '../components/GitHubStars.vue'
import { firmwareRepoUrl } from '../espcontrol'
import { ico } from './icons'
import { themes, startScene } from './scenes'
import { mountDemo } from './demo'
import './home.css'

const root = ref(null)
const [key, , , headline, summary, description] = themes[startScene]
const steps = [
  ['display', 'Choose a screen', 'Compare the size and layout of supported ESP32 panels.', '/screens/'],
  [
    'usb',
    'Install in your browser',
    'Connect by USB, join WiFi and pair with Home Assistant.',
    '/getting-started/install',
  ],
  [
    'grid',
    'Add your first card',
    'Try one light or switch before building out the rest of your panel.',
    '/features/setup#set-up-your-first-controls',
  ],
]

let dispose
onMounted(() => {
  dispose = mountDemo(root.value)
})
onBeforeUnmount(() => dispose?.())
</script>

<template>
  <div ref="root" class="esp-home" :data-look="key">
    <main id="home">
      <header class="row inner">
        <button class="brand" aria-label="EspControl home">
          <img src="/images/espcontrol-logo.svg" alt="" />EspControl
        </button>
        <nav aria-label="Main">
          <a href="#start">How it works</a>
          <a href="/screens/">Screens</a>
          <a href="/card-types/">Cards</a>
        </nav>
        <div class="header-actions">
          <GitHubStars homepage><span class="git-mark" v-html="ico('git', 25)" /></GitHubStars>
          <a href="/getting-started/install" class="primary">Get started<span v-html="ico('arrow', 20)" /></a>
        </div>
        <button class="mobile" aria-label="Menu" aria-expanded="false" v-html="ico('menu', 25)"></button>
      </header>
      <section class="hero" aria-label="Interactive panel examples">
        <div class="copy" aria-live="polite">
          <h1>{{ headline }}<span>.</span></h1>
          <p>
            <span class="scene-summary">{{ summary }}</span
            ><span class="source-note">Free and open source software.</span>
          </p>
        </div>
        <div class="scene">
          <img
            id="heroArt"
            :src="'/home/' + key + '.webp'"
            :alt="description"
            width="1672"
            height="941"
            fetchpriority="high"
            draggable="false"
          />
          <div class="sprites" aria-hidden="true"></div>
          <div class="targets"></div>
          <section hidden id="inspector" role="dialog">
            <button class="device-back" aria-label="Back to dashboard"></button>
            <div class="device-tabs"></div>
            <div class="controls"></div>
            <div class="player" hidden></div>
          </section>
        </div>
        <div class="explore inner">
          <button class="arrow previous" aria-label="Previous example"></button>
          <div class="trail" role="group" aria-label="Choose an example"></div>
          <button class="arrow next" aria-label="Next example"></button>
        </div>
        <div class="hint"></div>
      </section>
    </main>
    <section id="start">
      <div class="inner">
        <h2>Make it yours.</h2>
        <div class="steps">
          <a v-for="[icon, title, text, link] in steps" :key="link" :href="link">
            <span class="row" v-html="ico(icon, 28) + ico('up', 21)" />
            <h3>{{ title }}</h3>
            <p>{{ text }}</p>
          </a>
        </div>
      </div>
    </section>
    <details class="home-guide inner">
      <summary>Features, setup and where to buy</summary>
      <div class="vp-doc"><slot /></div>
    </details>
    <footer class="row inner">
      <button class="brand" aria-label="EspControl home">
        <img src="/images/espcontrol-logo.svg" alt="" />EspControl
      </button>
      <nav aria-label="Resources">
        <a href="/guides/">Guides</a>
        <a href="/reference/faq">FAQ</a>
        <a href="/getting-started/troubleshooting">Troubleshooting</a>
        <a :href="firmwareRepoUrl" target="_blank" rel="noopener">GitHub<span v-html="ico('up', 16)" /></a>
      </nav>
    </footer>
  </div>
</template>
