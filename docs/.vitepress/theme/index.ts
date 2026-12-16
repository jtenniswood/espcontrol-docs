import { defineAsyncComponent, h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './styles.css'
import DocChapter from './components/DocChapter.vue'
import GitHubStars from './components/GitHubStars.vue'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(GitHubStars),
      'doc-footer-before': () =>
        h(
          'a',
          {
            class: 'support-link',
            href: 'https://www.buymeacoffee.com/jtenniswood',
            target: '_blank',
            rel: 'noopener',
          },
          'Buy me a coffee',
        ),
    })
  },
  enhanceApp({ app }) {
    app.component('DocChapter', DocChapter)
    app.component(
      'EspInstallButton',
      defineAsyncComponent(() => import('./components/EspInstallButton.vue')),
    )
    app.component(
      'EspInstallSelector',
      defineAsyncComponent(() => import('./components/EspInstallSelector.vue')),
    )
    app.component('GitHubStars', GitHubStars)
  },
}
