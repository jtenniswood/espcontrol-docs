# EspControl docs

Standalone VitePress site for the EspControl documentation, served at
[espcontrol.app](https://espcontrol.app/).

## Develop locally

Run `npm ci` to install dependencies, then `npm run docs:dev` to start the
development server. Run `npm run docs:build` to build the site and check links,
redirects, and the USB installer. The built site is in `docs/.vitepress/dist`.
For the browser check, run `npx playwright install chromium` and then
`npm run docs:check-installer` after building.

Firmware releases, USB install manifests and binaries, and GitHub stars come
from [jtenniswood/espcontrol](https://github.com/jtenniswood/espcontrol). The USB
installer uses the firmware files served by that repository's existing
GitHub Pages workflow. Local builds use the checked-in snapshots of the
generated screen guides, device profiles, icon catalog, and icon font.

## Publish

GitHub Actions runs the docs build and the Chromium installer checks on pull
requests and before deploying `main` to [GitHub Pages](https://espcontrol.app/).
The deployment can also be run manually from the Actions tab.

## Firmware release refresh

The Pages workflow builds with generated data from the source commit recorded
in the latest published stable firmware release. It checks for a new release
every 30 minutes and compares it with the release recorded in the live site's
`firmware-release.json`. If it changed, the workflow builds, tests, and deploys
the site directly. Written guides still follow the normal docs PR workflow.

To trigger the check immediately after the firmware Pages workflow verifies
its public assets, set `DOCS_DEPLOY_TOKEN` in the firmware repository's Actions
secrets. Use a fine-grained credential scoped to `espcontrol-docs` with
**Actions: write**. The scheduled check also works without this credential.
