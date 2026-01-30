import React from 'react'
import type { TokenWithLines } from '@/features/markdown/ui/markdownPreviewLex'
import type { Token, TokensCallout } from './MarkdownTokens'
import { addLineRangesToTokens } from '@/features/markdown/ui/markdownPreviewLex'
import MarkdownTokenRenderer from './MarkdownTokenRenderer'
import type { RenderOpts } from './MarkdownRendererTypes'
import { MarkdownBlockContainer } from './MarkdownBlockContainer'
import { UI_THEME_TOKENS } from '@/lib/ui/theme-tokens'
import {
  MARKDOWN_BLOCK_GUTTER_PADDING_LEFT_CLASS,
  MARKDOWN_BLOCK_GUTTER_PADDING_RIGHT_CLASS,
} from './MarkdownBlockGutter'

type MarkdownCalloutBlockProps = {
  token: TokenWithLines
  highlightClass: string
  highlightStyle?: React.CSSProperties
  opts: RenderOpts
  baseTextClass: string
  commonBlockClass: string
  fragmentsEnabled?: boolean
  fragmentStep?: number
  fragmentClassNames?: string[]
  fragmentTags?: string[]
}

const getCalloutBorderClass = (calloutType: string): string => {
  const t = String(calloutType || '').trim().toLowerCase()
  if (t === 'tip' || t === 'hint') return 'border-emerald-400 dark:border-emerald-600'
  if (t === 'warning' || t === 'caution') return 'border-amber-400 dark:border-amber-600'
  if (t === 'danger' || t === 'error' || t === 'fail') return 'border-red-400 dark:border-red-600'
  if (t === 'example') return 'border-indigo-400 dark:border-indigo-600'
  if (t === 'note' || t === 'info') return 'border-blue-400 dark:border-blue-600'
  return 'border-slate-300 dark:border-slate-600'
}

export const MarkdownCalloutBlock = React.memo(function MarkdownCalloutBlock({
  token: t,
  highlightClass,
  highlightStyle,
  opts,
  baseTextClass,
  commonBlockClass,
  fragmentsEnabled,
  fragmentStep,
  fragmentClassNames,
  fragmentTags,
}: MarkdownCalloutBlockProps) {
  const callout = t as unknown as TokensCallout
  const endLine = t.endLine || t.startLine
  const blockControlsAllowed =
    !opts.markdownPresentationMode &&
    !!opts.viewerBlockEditingEnabled &&
    opts.markdownBlockControlsEnabled !== false
  const canInsertLine = blockControlsAllowed && !!opts.onInsertLineAfter && Number.isFinite(endLine)
  const canReorder = blockControlsAllowed && !!opts.onReorderLineBlock && Number.isFinite(t.startLine)
  const gutterEnabled = (canInsertLine || canReorder) && opts.markdownBlockGutterEnabled !== false

  const borderClass = getCalloutBorderClass(callout.calloutType)
  const contentTokens = addLineRangesToTokens((callout.tokens || []) as unknown as Token[], 0)
  const wrapperClassName = [
    'mt-4 mb-4',
    `pl-4 py-2 border-l-4 ${borderClass} ${UI_THEME_TOKENS.table.rowRelated} rounded-r`,
    'text-left',
    baseTextClass,
    commonBlockClass,
    gutterEnabled ? MARKDOWN_BLOCK_GUTTER_PADDING_LEFT_CLASS : '',
    gutterEnabled ? MARKDOWN_BLOCK_GUTTER_PADDING_RIGHT_CLASS : '',
  ]
    .filter(Boolean)
    .join(' ')

  const inner = (
    <MarkdownTokenRenderer
      tokens={contentTokens}
      blockNestingLevel={1}
      activeDocumentPath={opts.activeDocumentPath}
      highlightedLineRange={null}
      markdownWordWrap={opts.markdownWordWrap}
      markdownPresentationMode={opts.markdownPresentationMode}
      uiPanelTextFontClass={opts.uiPanelTextFontClass}
      uiPanelMonospaceTextClass={opts.uiPanelMonospaceTextClass}
      mermaidFrontmatterConfig={opts.mermaidFrontmatterConfig}
      rootThemeMode={opts.rootThemeMode}
      previewOverlayScope={opts.previewOverlayScope}
      previewOverlayPortalTarget={opts.previewOverlayPortalTarget}
      fragmentsEnabled={fragmentsEnabled}
      fragmentStep={fragmentStep}
      fragmentClassNames={fragmentClassNames}
      fragmentTags={fragmentTags}
    />
  )

  if (callout.foldable) {
    return (
      <MarkdownBlockContainer
        as="details"
        className={wrapperClassName}
        highlightClass={highlightClass}
        highlightStyle={highlightStyle}
        startLine={t.startLine}
        endLine={t.endLine}
        defaultOpen={!callout.collapsed}
      >
        <summary className={[UI_THEME_TOKENS.text.primary, 'font-semibold cursor-pointer select-none'].join(' ')}>
          {callout.title}
        </summary>
        <section className="mt-2">{inner}</section>
      </MarkdownBlockContainer>
    )
  }

  return (
    <MarkdownBlockContainer
      as="aside"
      className={wrapperClassName}
      highlightClass={highlightClass}
      highlightStyle={highlightStyle}
      startLine={t.startLine}
      endLine={t.endLine}
      aria-label={callout.title}
    >
      <header className={[UI_THEME_TOKENS.text.primary, 'font-semibold'].join(' ')}>{callout.title}</header>
      <section className="mt-2">{inner}</section>
    </MarkdownBlockContainer>
  )
})
