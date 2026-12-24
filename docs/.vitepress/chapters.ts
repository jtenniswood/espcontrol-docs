import type { MarkdownRenderer } from 'vitepress'

// Keep Markdown in charge of heading anchors, inline formatting and search.
// Only the title and its opening paragraph belong in the blue chapter header.
export function docChapters(md: MarkdownRenderer) {
  md.core.ruler.push('espcontrol-chapter', (state) => {
    const { tokens, env } = state
    if (env.frontmatter?.layout != null && env.frontmatter.layout !== 'doc') return

    const start = tokens.findIndex((token) => token.type === 'heading_open' && token.tag === 'h1')
    if (start < 0) return
    // VitePress inserts a space before its invisible permalink. Drop it so
    // the accent dot sits directly against the last letter of the title.
    const title = tokens[start + 1].children ?? []
    const anchor = title.findIndex((token) => token.attrGet('class') === 'header-anchor')
    if (title[anchor - 1]?.content === ' ') title.splice(anchor - 1, 1)

    let end = start + 3 // heading_open, inline, heading_close
    const intro = tokens[end + 1]
    if (
      tokens[end]?.type === 'paragraph_open' &&
      intro?.children?.some((child) => child.type === 'text' && child.content.trim()) &&
      !intro.children.some((child) => child.type === 'image')
    ) {
      end += 3
    }

    const wrapper = (content: string) => {
      const token = new state.Token('html_block', '', 0)
      token.content = content + '\n'
      return token
    }
    tokens.splice(end, 0, wrapper('</DocChapter>'))
    tokens.splice(start, 0, wrapper('<DocChapter>'))
  })
}
