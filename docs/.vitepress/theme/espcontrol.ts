const repository = 'jtenniswood/espcontrol'

export const firmwareRepoUrl = `https://github.com/${repository}`
export const firmwareRepoApiUrl = `https://api.github.com/repos/${repository}`

const firmwareBaseUrl = 'https://jtenniswood.github.io/espcontrol/firmware/'

export function firmwareManifestUrl(slug: string) {
  return new URL(`${slug}/manifest.json`, firmwareBaseUrl).href
}
