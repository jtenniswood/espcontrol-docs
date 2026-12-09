<template>
  <div :class="embedded ? 'installer-actions' : 'esp-install-wrapper'">
    <div v-if="!slug" class="installer-status">
      Choose your display and hardware version above to enable USB installation.
    </div>
    <div v-else-if="status === 'preparing'" class="installer-status">
      Preparing installer...
    </div>
    <div v-else-if="status === 'unsupported'" class="installer-status warning">
      Your browser does not support WebSerial. Use Chrome or Edge on desktop.
    </div>
    <div v-else-if="loadError" class="installer-status warning">
      <span>{{ loadError }}</span>
      <button type="button" class="retry-button" @click="prepareInstaller">Try again</button>
    </div>
    <div v-else-if="status === 'checking'" class="installer-status">
      Checking the latest firmware...
    </div>
    <div v-else-if="status === 'unpublished'" class="installer-status warning">
      <slot name="unpublished">
        WebInstall firmware for this panel has not been published yet. Use the manual ESPHome
        setup below or check again after the next EspControl release.
      </slot>
    </div>
    <div v-else-if="status === 'loading'" class="installer-status">
      Loading installer...
    </div>
    <div v-else class="install-button">
      <esp-web-install-button :manifest="manifestUrl">
        <button slot="activate" class="brand-button">Install Espcontrol</button>
      </esp-web-install-button>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { firmwareManifestUrl } from '../espcontrol'
import { loadUsbInstaller } from '../usb-installer'

const props = defineProps({
  embedded: Boolean,
  slug: { type: String, default: 'guition-esp32-p4-jc1060p470' }
})
const manifestUrl = firmwareManifestUrl(props.slug)
const status = ref('preparing')
const loadError = ref('')
const controller = new AbortController()

async function prepareInstaller() {
  status.value = 'checking'
  loadError.value = ''
  try {
    const response = await fetch(manifestUrl, { cache: 'no-store', signal: controller.signal })
    if (response.status === 404) {
      status.value = 'unpublished'
      return
    }
    if (!response.ok) {
      loadError.value = `Could not check for WebInstall firmware (HTTP ${response.status}).`
      return
    }
  } catch {
    if (!controller.signal.aborted) {
      loadError.value = 'Could not check for WebInstall firmware. Check your connection.'
    }
    return
  }

  status.value = 'loading'
  try {
    await loadUsbInstaller()
    status.value = 'ready'
  } catch (err) {
    loadError.value = `Failed to load the USB installer. ${err?.message || ''}`.trim()
  }
}

onMounted(() => {
  if (!props.slug) return
  if ('serial' in navigator) prepareInstaller()
  else status.value = 'unsupported'
})

// The selector keys this component by slug, so switching panels cancels the old check.
onUnmounted(() => controller.abort())
</script>

<style scoped>
.esp-install-wrapper {
  margin: 1.5rem 0;
}

.brand-button {
  display: inline-block;
  border: 1px solid transparent;
  text-align: center;
  font-weight: 600;
  white-space: nowrap;
  transition: color 0.25s, border-color 0.25s, background-color 0.25s;
  border-radius: 20px;
  padding: 0 20px;
  line-height: 38px;
  font-size: 14px;
  color: var(--vp-button-brand-text);
  background-color: var(--vp-button-brand-bg);
  cursor: pointer;
}

.brand-button:hover {
  background-color: var(--vp-button-brand-hover-bg);
}

.installer-status {
  padding: 12px 16px;
  border-radius: 8px;
  background-color: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
  font-size: 14px;
}

.installer-status.warning {
  background-color: var(--vp-c-warning-soft);
  color: var(--vp-c-warning-1);
}

.retry-button {
  margin-left: 10px;
  border: 1px solid currentColor;
  border-radius: 12px;
  padding: 2px 10px;
  color: inherit;
  background: transparent;
  font: inherit;
  cursor: pointer;
}

.installer-actions {
  margin-top: 16px;
}

.installer-actions .installer-status {
  padding: 10px 14px;
}

.installer-actions .brand-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 170px;
}

@media (max-width: 640px) {
  .installer-actions .brand-button {
    width: 100%;
  }
}
</style>
