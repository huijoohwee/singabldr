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
import { normalizeMarkdownAsciiBlocks } from 'grph-shared/markdown/asciiBlocks'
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

const allowlistedDataImageRe = /^data:image\/(png|jpe?g|gif|webp|svg\+xml);base64,/i
const defaultValidateLink = md.validateLink.bind(md)
md.validateLink = (url: string) => {
  const s = String(url || '').trim()
  if (allowlistedDataImageRe.test(s)) return true
  return defaultValidateLink(s)
}

const LARGE_DOC_FAST_MODE_CHARS = 200_000

const mdFast = new MarkdownIt({
  html: false,
  linkify: false,
  typographer: false,
  breaks: false,
})

const mdFastHtml = new MarkdownIt({
  html: true,
  linkify: false,
  typographer: false,
  breaks: false,
})

const defaultValidateLinkFastHtml = mdFastHtml.validateLink.bind(mdFastHtml)
mdFastHtml.validateLink = (url: string) => {
  const s = String(url || '').trim()
  if (allowlistedDataImageRe.test(s)) return true
  return defaultValidateLinkFastHtml(s)
}

export const lexMarkdown = (
  markdownText: string,
): { tokens: TokenWithLines[]; startLineOffset: number; meta: MarkdownFrontmatter } => {
  const text = String(markdownText || '')
  if (!text.startsWith('---')) {
    const { tokens } = lexMarkdownContent(text, 0)
    return { tokens, startLineOffset: 0, meta: {} }
  }

  const lines = splitMarkdownLines(text)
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
  const input = String(markdownText || '')
  const base = input.includes('<v-clicks') ? normalizeVClicksHtmlBlocks(input) : input
  const asciiNormalized = normalizeMarkdownAsciiBlocks(base)
  const content =
    asciiNormalized.includes('[[') || asciiNormalized.includes('^') ? normalizeMarkdownWikiLinksAndBlockIds(asciiNormalized) : asciiNormalized

  const largeMode = content.length > LARGE_DOC_FAST_MODE_CHARS
  const srcLines = largeMode ? [] : splitMarkdownLines(content)
  const parser = (() => {
    if (!largeMode) return md
    const wantsHtml = /<\s*(table|img|picture|iframe|video|audio|svg|v-clicks|div|section|main|article|aside|nav|header|footer|ul|ol|details|figure|pre)\b/i.test(content)
    return wantsHtml ? mdFastHtml : mdFast
  })()
  const mdTokens = parser.parse(content, {}) as unknown as MdToken[]
  const tokens = buildBlockTokens(mdTokens, lineOffset, srcLines)
  return { tokens }
}
