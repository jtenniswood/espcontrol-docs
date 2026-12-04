# EspControl docs

Standalone VitePress copy of the EspControl documentation. The site build uses
`/espcontrol-docs/` as its base path.

## Develop locally

Run `npm ci` to install dependencies, then `npm run docs:dev` to start the
development server. Run `npm run docs:build` to build the site and check links,
redirects, and the USB installer. The built site is in `docs/.vitepress/dist`.
For the browser check, run `npx playwright install chromium` and then
`npm run docs:check-installer` after building.

Firmware releases, USB install manifests and binaries, and GitHub stars come
from [jtenniswood/espcontrol](https://github.com/jtenniswood/espcontrol). The USB
installer uses the firmware files served by that repository's existing
GitHub Pages workflow. The icon gallery uses a checked-in snapshot of the
firmware repository's icon catalog.

## Publish

GitHub Actions checks the docs build on pull requests and publishes pushes to
`main` to [GitHub Pages](https://jtenniswood.github.io/espcontrol-docs/). The
deployment can also be run manually from the Actions tab.
