import MarkdownIt from 'markdown-it'
import markdownItFootnote from 'markdown-it-footnote'
import markdownItSub from 'markdown-it-sub'
import markdownItSup from 'markdown-it-sup'
import markdownItMark from 'markdown-it-mark'
import markdownItAnchor from 'markdown-it-anchor'
import { parseMarkdownFrontmatter, splitMarkdownLines, type MarkdownFrontmatter } from '@/lib/markdown'
import { hashText } from '@/features/parsers/hash'
import { slugify } from 'grph-shared/markdown/slugify'
import { normalizeMarkdownWikiLinksAndBlockIds } from 'grph-shared/markdown/wikiLinks'
import {
  MdToken,
  TokenWithLines,
  normalizeVClicksHtmlBlocks,
} from './markdownPreviewLexUtils'
import { buildBlockTokens } from './markdownPreviewLexBlock'

// Re-export TokenWithLines as it was originally exported from here
export type { TokenWithLines } from './markdownPreviewLexUtils'
export { addLineRangesToTokens } from './markdownPreviewLexUtils'

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: false,
  breaks: false,
})
  .use(markdownItFootnote)
  .use(markdownItSub)
  .use(markdownItSup)
  .use(markdownItMark)
  .use(markdownItAnchor, {
    permalink: false,
    slugify: (s: string) => slugify(s),
  })

export const lexMarkdown = (
  markdownText: string,
): { tokens: TokenWithLines[]; startLineOffset: number; meta: MarkdownFrontmatter } => {
  const lines = splitMarkdownLines(markdownText)
  const { startIndex, meta } = parseMarkdownFrontmatter(lines)
  const content = lines.slice(startIndex).join('\n')
  const { tokens } = lexMarkdownContent(content, startIndex)
  return { tokens, startLineOffset: startIndex, meta }
}

export const buildMarkdownTokensKey = (markdownText: string): string => {
  const text = String(markdownText || '')
  return `${text.length}|${hashText(text)}`
}

export const lexMarkdownContent = (
  markdownText: string,
  lineOffset: number,
): { tokens: TokenWithLines[] } => {
  const base = normalizeVClicksHtmlBlocks(String(markdownText || ''))
  const content = normalizeMarkdownWikiLinksAndBlockIds(base)
  const srcLines = splitMarkdownLines(content)
  const mdTokens = md.parse(content, {}) as unknown as MdToken[]
  const tokens = buildBlockTokens(mdTokens, lineOffset, srcLines)
  return { tokens }
}
