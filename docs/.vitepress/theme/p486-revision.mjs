// The bootloader and application must both support the reported P4 revision.
// esptool-js encodes revisions as major * 100 + minor.
export function p486Firmware(revision) {
  if (!Number.isInteger(revision)) return ''
  if (revision >= 301 && revision <= 399) return 'esp32-p4-86-v3'
  if (revision >= 0 && revision <= 199) return 'esp32-p4-86'
  return ''
}

export async function readP486Revision(loader) {
  try {
    // detectChip uses the ROM loader only. No stub, erase or flash operation.
    await loader.detectChip()
    if (loader.chip?.CHIP_NAME !== 'ESP32-P4') return null
    return await loader.chip.getChipRevision(loader)
  } finally {
    try {
      if (loader.chip) await loader.after('hard_reset')
    } finally {
      await loader.transport.disconnect()
    }
  }
}
