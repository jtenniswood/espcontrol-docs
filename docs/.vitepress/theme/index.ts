import { defineAsyncComponent, h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import './styles.css'
import GitHubStars from './components/GitHubStars.vue'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(GitHubStars),
    })
  },
  enhanceApp({ app }) {
    app.component('EspInstallButton', defineAsyncComponent(() => import('./components/EspInstallButton.vue')))
    app.component('EspInstallSelector', defineAsyncComponent(() => import('./components/EspInstallSelector.vue')))
    app.component('GitHubStars', GitHubStars)
  },
}
