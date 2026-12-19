<template>
  <div class="esp-install-selector">
    <div class="device-list" role="group" aria-label="Target install device">
      <div
        v-for="device in visibleDevices"
        :key="device.slug"
        class="device-card"
        :class="{ selected: selectedDevice?.slug === device.slug }"
      >
        <button
          type="button"
          class="device-choice"
          :disabled="checking"
          :aria-pressed="selectedDevice?.slug === device.slug"
          @click="selectedDevice = device"
        >
          <span
            class="device-screen"
            :class="device.shape"
            :style="{
              '--screen-aspect': device.aspect,
              '--grid-cols': device.cols,
              '--grid-rows': device.rows
            }"
            aria-hidden="true"
          >
            <span class="screen-grid">
              <span v-for="slot in device.slots" :key="slot"></span>
            </span>
          </span>
          <span class="device-copy">
            <span class="device-name">{{ device.size }}</span>
            <span class="device-meta">{{ device.name }} - {{ device.resolution }}</span>
            <span class="device-tags">
              <span>{{ device.orientation }}</span>
              <span>{{ device.slots }} buttons</span>
            </span>
          </span>
          <span class="device-check" aria-hidden="true"></span>
        </button>
        <div v-if="device.versions.length > 1" class="device-version">
          <label :for="`${device.slug}-version`">Hardware version</label>
          <span class="device-version-control">
            <select
              :id="`${device.slug}-version`"
              v-model="selectedVersions[device.slug]"
              :disabled="checking"
              :aria-label="`${device.size} hardware version`"
              :aria-describedby="`${device.slug}-revision`"
              @pointerdown="device.defaultVersion && (selectedDevice = device)"
              @change="chooseVersion(device)"
            >
              <option disabled value="">Choose hardware version</option>
              <option v-for="version in device.versions" :key="version.slug" :value="version.slug">
                {{ version.label }}
              </option>
            </select>
          </span>
          <span :id="`${device.slug}-revision`" class="device-revision">
            {{ selectedVersion(device)?.revision }}
          </span>
        </div>
      </div>
    </div>

    <div v-if="selectedDevice?.slug === p486.slug" class="chip-check">
      <template v-if="serialAvailable">
        <button type="button" :disabled="checking" @click="checkChip">
          {{ checking ? 'Reading chip revision…' : 'Check chip over USB' }}
        </button>
        <span>This restarts the panel without installing or erasing anything.</span>
      </template>
      <a href="/screens/p4-86#identify">How to identify your panel</a>
      <div v-if="checkMessage" role="status">{{ checkMessage }}</div>
    </div>

    <EspInstallButton v-if="!checking" :key="selected?.slug" :slug="selected?.slug ?? ''" embedded>
      <template #unpublished>
        WebInstall firmware for this panel has not been published yet. Use its manual ESPHome
        setup or check again after the next EspControl release.
      </template>
    </EspInstallButton>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { p486Firmware, readP486Revision } from '../p486-revision.mjs'
import EspInstallButton from './EspInstallButton.vue'

const devices = [
  {
    slug: 'guition-esp32-p4-jc8012p4a1',
    name: 'JC8012P4A1',
    size: '10.1 inch',
    resolution: '1280 x 800',
    orientation: 'Landscape',
    slots: 20,
    cols: 5,
    rows: 4,
    aspect: '1280 / 800',
    shape: 'landscape',
    versions: [
      {
        slug: 'guition-esp32-p4-jc8012p4a1-v3',
        number: 3,
        label: 'V3 — Production silicon',
        revision: 'ESP32-P4 v3.x silicon; confirm with chip information first'
      },
      {
        slug: 'guition-esp32-p4-jc8012p4a1',
        number: 1,
        label: 'V1 — Original panel',
        revision: 'Rear case 2627 or lower'
      },
      {
        slug: 'guition-esp32-p4-jc8012p4a1-v2',
        number: 2,
        label: 'V2 — New panel',
        revision: 'Rear case 2628 or higher'
      }
    ]
  },
  {
    slug: 'guition-esp32-p4-jc1060p470',
    name: 'JC1060P470',
    size: '7 inch',
    resolution: '1024 x 600',
    orientation: 'Landscape',
    slots: 15,
    cols: 5,
    rows: 3,
    aspect: '1024 / 600',
    shape: 'landscape',
    versions: [
      {
        slug: 'guition-esp32-p4-jc1060p470-v3',
        number: 3,
        label: 'V3 — Production silicon',
        revision: 'ESP32-P4 v3.1–v3.99; confirmed on v3.2; check chip information first'
      },
      {
        slug: 'guition-esp32-p4-jc1060p470',
        number: 1,
        label: 'V1 — Original panel',
        revision: 'Unmarked case; board date before 2622'
      },
      {
        slug: 'guition-esp32-p4-jc1060p470-v2',
        number: 2,
        label: 'V2 — New panel',
        revision: 'Case marked V2; board date 2622 or newer'
      }
    ]
  },
  {
    slug: 'guition-esp32-p4-jc4880p443',
    name: 'JC4880P443',
    size: '4.3 inch',
    resolution: '480 x 800',
    orientation: 'Portrait',
    slots: 6,
    cols: 2,
    rows: 3,
    aspect: '480 / 800',
    shape: 'portrait',
    versions: [
      {
        slug: 'guition-esp32-p4-jc4880p443',
        number: 1,
        label: 'V1 — Original panel',
        revision: 'ESP32-P4 engineering sample, below v3.0; not SKU V3'
      },
      {
        slug: 'guition-esp32-p4-jc4880p443-v3',
        number: 3,
        label: 'V3 — Production silicon',
        revision: 'SKU 10150002-V3; ESP32-P4 v3.x chip (including v3.2)'
      }
    ]
  },
  {
    slug: 'esp32-p4-86',
    name: 'ESP32-P4 86 Panel ETH-2RO',
    defaultVersion: 'esp32-p4-86-v3',
    size: '4 inch P4',
    resolution: '720 x 720',
    orientation: 'Square',
    slots: 9,
    cols: 3,
    rows: 3,
    aspect: '1 / 1',
    shape: 'square',
    versions: [
      {
        slug: 'esp32-p4-86-v3',
        number: 3,
        label: 'V3 — New panel',
        revision: 'ESP32-P4 v3.1–v3.99, including v3.2'
      },
      {
        slug: 'esp32-p4-86',
        number: 1,
        label: 'Original panel',
        revision: 'ESP32-P4 v0.x or v1.x'
      }
    ]
  },
  {
    slug: 'guition-esp32-s3-4848s040',
    name: '4848S040',
    size: '4 inch S3',
    resolution: '480 x 480',
    orientation: 'Square',
    slots: 9,
    cols: 3,
    rows: 3,
    aspect: '1 / 1',
    shape: 'square',
    versions: [
      {
        slug: 'guition-esp32-s3-4848s040',
        number: 1,
        label: 'V1 — Original panel'
      }
    ]
  }
].map(device => ({
  ...device,
  // Keep the newest hardware revision first, regardless of declaration order.
  versions: [...device.versions].sort((a, b) => b.number - a.number)
}))

const props = defineProps({ p486Only: Boolean })
const p486 = devices.find(device => device.slug === 'esp32-p4-86')
const visibleDevices = props.p486Only ? [p486] : devices
const selectedDevice = ref(props.p486Only ? p486 : null)
const selectedVersions = ref(Object.fromEntries(
  devices.map(device => [
    device.slug,
    device.defaultVersion ?? (device.versions.length === 1 ? device.versions[0].slug : '')
  ])
))
const selectedVersion = device => device?.versions.find(
  version => version.slug === selectedVersions.value[device.slug]
)
const selected = computed(() => selectedVersion(selectedDevice.value))
const checking = ref(false)
const checkMessage = ref('')
const serialAvailable = ref(false)
onMounted(() => { serialAvailable.value = 'serial' in navigator })

function chooseVersion(device) {
  selectedDevice.value = device
  if (device.slug === p486.slug) checkMessage.value = ''
}

async function checkChip() {
  if (checking.value) return
  checking.value = true
  checkMessage.value = ''
  try {
    const port = await navigator.serial.requestPort()
    if (!port) return
    selectedVersions.value[p486.slug] = ''
    const { ESPLoader, Transport } = await import('esptool-js')
    const loader = new ESPLoader({ transport: new Transport(port), baudrate: 115200 })
    const revision = await readP486Revision(loader)
    if (!Number.isInteger(revision)) {
      checkMessage.value = 'No ESP32-P4 detected. Check the model and USB port before installing.'
      return
    }
    const chip = `ESP32-P4 v${Math.floor(revision / 100)}.${revision % 100}`
    selectedVersions.value[p486.slug] = p486Firmware(revision)
    checkMessage.value = selected.value
      ? `${chip} detected. Selected ${selected.value.label}. Confirm the board says ETH-2RO before installing.`
      : `${chip} detected. Neither image supports this revision. Do not install.`
  } catch (error) {
    if (error?.name !== 'NotFoundError') {
      checkMessage.value = 'Could not read the chip. Close other serial tools, reconnect USB and try again, or check the startup log.'
    }
  } finally {
    checking.value = false
  }
}
</script>

<style scoped>
.esp-install-selector {
  margin: 1.5rem 0;
}

.chip-check {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 12px;
  margin-bottom: 16px;
  font-size: 14px;
  line-height: 1.5;
}

.chip-check button {
  padding: 6px 14px;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 20px;
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.chip-check [role="status"] {
  width: 100%;
  font-weight: 600;
}

.device-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}

.device-card {
  position: relative;
  min-width: 0;
  padding: 14px;
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-soft);
  text-align: left;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    box-shadow 0.2s,
    transform 0.2s;
}

.device-card:hover {
  border-color: var(--vp-c-brand-2);
  transform: translateY(-1px);
}

.device-choice:focus-visible,
.device-version select:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

.device-card.selected {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.12);
}

.device-choice {
  display: grid;
  grid-template-columns: 74px 1fr 22px;
  gap: 14px;
  align-items: center;
  width: 100%;
  min-height: 96px;
  color: inherit;
  text-align: left;
  cursor: pointer;
}

.device-version {
  display: grid;
  gap: 6px;
  margin-top: 12px;
}

.device-version label {
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 600;
}

.device-version select {
  width: 100%;
  min-width: 0;
  padding: 8px 36px 8px 10px;
  border: 1px solid var(--vp-c-border);
  border-radius: 6px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  font: inherit;
  font-size: 13px;
  appearance: none;
  cursor: pointer;
}

.device-version-control {
  position: relative;
  display: block;
  min-width: 0;
}

.device-version-control::after {
  position: absolute;
  top: 50%;
  right: 14px;
  width: 7px;
  height: 7px;
  border-right: 1.5px solid var(--vp-c-text-2);
  border-bottom: 1.5px solid var(--vp-c-text-2);
  content: "";
  pointer-events: none;
  transform: translateY(-70%) rotate(45deg);
}

.device-screen {
  display: grid;
  justify-self: center;
  width: 66px;
  aspect-ratio: var(--screen-aspect);
  padding: 5px;
  border: 2px solid color-mix(in srgb, var(--vp-c-text-1) 18%, transparent);
  border-radius: 7px;
  background: #121820;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.06);
}

.device-screen.portrait {
  width: 44px;
}

.device-screen.square {
  width: 58px;
}

.screen-grid {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols), 1fr);
  grid-template-rows: repeat(var(--grid-rows), 1fr);
  gap: 2px;
}

.screen-grid span {
  min-width: 0;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.18);
}

.device-copy {
  display: grid;
  gap: 5px;
  min-width: 0;
}

.device-name {
  font-size: 16px;
  font-weight: 700;
  line-height: 1.2;
}

.device-meta {
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.3;
}

.device-revision {
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.25;
}

.device-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.device-tags span {
  padding: 2px 7px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg);
}

.device-check {
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 50%;
}

.device-card.selected .device-check {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-1);
}

.device-card.selected .device-check::after {
  width: 7px;
  height: 11px;
  border: solid var(--vp-c-white);
  border-width: 0 2px 2px 0;
  content: "";
  transform: rotate(45deg) translate(-1px, -1px);
}

@media (max-width: 640px) {
  .device-list {
    grid-template-columns: 1fr;
  }

  .device-choice {
    grid-template-columns: 64px 1fr 22px;
  }
}
</style>
