import React from 'react'
import type { Token, TokensParagraph, TokensGeneric, TokensLink } from './MarkdownTokens'
import type { TokenWithLines } from '@/features/markdown/ui/markdownPreviewLex'
import {
  applyMediaProxySrc,
  getVimeoId,
  getYouTubeId,
  isAbsoluteWebUrl,
  isSafeHref,
  isVideoUrl,
  resolveHref,
} from '@/features/markdown/ui/markdownPreviewLinks'
import { renderInlineTokens } from './MarkdownInlineRenderer'
import { MediaWrapper, MediaIframe, MediaVideo } from './MarkdownMediaUi'
import type { RenderOpts } from './MarkdownRendererTypes'
import { MarkdownBlockContainer } from './MarkdownBlockContainer'
import { useGraphStore } from '@/hooks/useGraphStore'
import { getIconSizeClass } from '@/lib/ui'
import { UI_COPY } from '@/lib/config'
import {
  MARKDOWN_BLOCK_GUTTER_PADDING_LEFT_CLASS,
  MARKDOWN_BLOCK_GUTTER_PADDING_RIGHT_CLASS,
  MarkdownBlockDropMarkers,
  MarkdownBlockGutterControls,
  useMarkdownLineBlockDnD,
} from './MarkdownBlockGutter'

type MarkdownParagraphBlockProps = {
  token: TokenWithLines
  highlightClass: string
  opts: RenderOpts
  baseTextClass: string
  commonBlockClass: string
  highlightStyle?: React.CSSProperties
  fragmentsEnabled?: boolean
  fragmentStep?: number
  fragmentClassNames?: string[]
  fragmentTags?: string[]
}

const isStandaloneLinkParagraph = (token: Token): string | null => {
  const p = token as unknown as TokensParagraph
  const inner = Array.isArray(p.tokens) ? p.tokens : []
  if (inner.length !== 1) return null
  const only = inner[0] as unknown as TokensGeneric
  if (only.type !== 'link') return null
  const link = only as unknown as TokensLink
  const href = String(link.href || '').trim()
  return href || null
}

export const MarkdownParagraphBlock = React.memo(function MarkdownParagraphBlock({
  token: t,
  highlightClass,
  opts,
  baseTextClass,
  commonBlockClass,
  highlightStyle,
  fragmentsEnabled = false,
  fragmentStep = 0,
  fragmentClassNames,
  fragmentTags,
}: MarkdownParagraphBlockProps) {
  const uiIconScale = useGraphStore(s => s.uiIconScale)
  const uiIconStrokeWidth = useGraphStore(s => s.uiIconStrokeWidth)
  const iconSizeClass = getIconSizeClass(uiIconScale)

  const standaloneHref = isStandaloneLinkParagraph(t as unknown as Token)
  if (standaloneHref && isSafeHref(standaloneHref) && isAbsoluteWebUrl(standaloneHref)) {
    const renderStandaloneMedia = (type: string, children: React.ReactNode) => (
      <MediaWrapper
        type={type}
        srcRaw={standaloneHref}
        startLine={t.startLine}
        endLine={t.endLine || t.startLine}
        highlightClass={highlightClass}
        highlightStyle={highlightStyle}
        opts={opts}
      >
        {children}
      </MediaWrapper>
    )

    const yt = getYouTubeId(standaloneHref)
    if (yt) {
      return renderStandaloneMedia(
        'youtube',
        <MediaIframe
          src={`https://www.youtube-nocookie.com/embed/${yt}`}
          title="YouTube"
          presentationMode={opts.markdownPresentationMode}
        />,
      )
    }

    const vimeo = getVimeoId(standaloneHref)
    if (vimeo) {
      return renderStandaloneMedia(
        'vimeo',
        <MediaIframe
          src={`https://player.vimeo.com/video/${vimeo}`}
          title="Vimeo"
          presentationMode={opts.markdownPresentationMode}
        />,
      )
    }

    if (isVideoUrl(standaloneHref)) {
      const resolved = resolveHref(standaloneHref, opts.activeDocumentPath)
      const src = applyMediaProxySrc(resolved)
      return renderStandaloneMedia('video', <MediaVideo src={src} />)
    }
  }

  const p = t as unknown as TokensParagraph
  const endLine = t.endLine || t.startLine
  const blockControlsAllowed =
    !opts.markdownPresentationMode &&
    !!opts.viewerBlockEditingEnabled &&
    opts.markdownBlockControlsEnabled !== false
  const canInsertLine = blockControlsAllowed && !!opts.onInsertLineAfter && Number.isFinite(endLine)
  const canReorder = blockControlsAllowed && !!opts.onReorderLineBlock && Number.isFinite(t.startLine)
  const gutterEnabled = (canInsertLine || canReorder) && opts.markdownBlockGutterEnabled !== false

  const dnd = useMarkdownLineBlockDnD({
    enabled: canReorder,
    targetStartLine: t.startLine,
    targetEndLine: endLine,
    onReorder: (source, target, position) => opts.onReorderLineBlock?.(source, target, position),
  })
  const baseClassName = ['mt-2 mb-2', baseTextClass, commonBlockClass]
    .filter(Boolean)
    .join(' ')
  return (
    <MarkdownBlockContainer
      as="p"
      className={`${baseClassName} relative group ${gutterEnabled ? `${MARKDOWN_BLOCK_GUTTER_PADDING_LEFT_CLASS} ${MARKDOWN_BLOCK_GUTTER_PADDING_RIGHT_CLASS}` : ''} ${dnd.isDragging ? 'opacity-60' : ''}`}
      highlightClass={highlightClass}
      highlightStyle={highlightStyle}
      startLine={t.startLine}
      endLine={t.endLine}
      onDragOver={dnd.handleDragOver}
      onDragLeave={dnd.handleDragLeave}
      onDrop={dnd.handleDrop}
    >
      {gutterEnabled && (
        <>
          <MarkdownBlockDropMarkers dragState={dnd.dragState} />
          <MarkdownBlockGutterControls
            canInsertLine={canInsertLine}
            onInsertLine={() => opts.onInsertLineAfter?.(endLine)}
            canReorder={canReorder}
            onDragStart={dnd.handleDragStart}
            onDragEnd={dnd.handleDragEnd}
            iconSizeClass={iconSizeClass}
            iconStrokeWidth={uiIconStrokeWidth}
            labelReorder={UI_COPY.markdownBlockReorderLineLabel}
            labelInsert={UI_COPY.markdownBlockInsertLineLabel}
          />
        </>
      )}
      {renderInlineTokens(p.tokens, {
        activeDocumentPath: opts.activeDocumentPath,
        uiPanelMonospaceTextClass: opts.uiPanelMonospaceTextClass,
        fragmentOptions:
          opts.markdownPresentationMode && fragmentsEnabled
            ? {
                enabled: true,
                currentStep: fragmentStep,
                classNames: fragmentClassNames || [],
                tags: fragmentTags || [],
              }
            : null,
      })}
    </MarkdownBlockContainer>
  )
})
