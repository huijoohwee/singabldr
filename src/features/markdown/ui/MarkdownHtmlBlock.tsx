import React from 'react'
import type { TokensHTML } from './MarkdownTokens'
import type { TokenWithLines } from '@/features/markdown/ui/markdownPreviewLex'
import {
  applyMediaProxySrc,
  extractAttr,
  isSafeHref,
  isSafeMediaSrc,
  looksLikeSingleTagBlock,
  parseHtmlNumberAttr,
  resolveHref,
  renderSafeHtmlBlock,
} from '@/features/markdown/ui/markdownPreviewLinks'
import { MediaWrapper, MediaIframe, MediaVideo, MediaImage } from './MarkdownMediaUi'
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

type MarkdownHtmlBlockProps = {
  token: TokenWithLines
  highlightClass: string
  opts: RenderOpts
  highlightStyle?: React.CSSProperties
  fragmentsEnabled?: boolean
  fragmentStep?: number
  fragmentClassNames?: string[]
  fragmentTags?: string[]
}

export const MarkdownHtmlBlock = React.memo(function MarkdownHtmlBlock({
  token: t,
  highlightClass,
  opts,
  highlightStyle,
  fragmentsEnabled = false,
  fragmentStep = 0,
  fragmentClassNames,
  fragmentTags,
}: MarkdownHtmlBlockProps) {
  const uiIconScale = useGraphStore(s => s.uiIconScale)
  const uiIconStrokeWidth = useGraphStore(s => s.uiIconStrokeWidth)
  const iconSizeClass = getIconSizeClass(uiIconScale)

  const html = String((t as unknown as TokensHTML).text || '').trim()
  if (/^<\s*\/\s*a\b[^>]*>$/i.test(html)) {
    return <React.Fragment>{''}</React.Fragment>
  }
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
  
  // iframe
  if (looksLikeSingleTagBlock(html, 'iframe')) {
    const srcRaw = extractAttr(html, 'src')
    if (srcRaw && isSafeHref(srcRaw) && isSafeMediaSrc(srcRaw)) {
      const src = resolveHref(srcRaw, opts.activeDocumentPath)
      return (
        <MediaWrapper
          type="iframe"
          srcRaw={srcRaw}
          startLine={t.startLine}
          endLine={t.endLine || t.startLine}
          highlightClass={highlightClass}
          highlightStyle={highlightStyle}
          opts={opts}
        >
          <MediaIframe src={src} title="Embedded content" presentationMode={opts.markdownPresentationMode} />
        </MediaWrapper>
      )
    }
  }

  // video
  if (looksLikeSingleTagBlock(html, 'video')) {
    const srcRaw = extractAttr(html, 'src')
    if (srcRaw && isSafeHref(srcRaw) && isSafeMediaSrc(srcRaw)) {
      const resolved = resolveHref(srcRaw, opts.activeDocumentPath)
      const src = applyMediaProxySrc(resolved)
      return (
        <MediaWrapper
          type="video"
          srcRaw={srcRaw}
          startLine={t.startLine}
          endLine={t.endLine || t.startLine}
          highlightClass={highlightClass}
          highlightStyle={highlightStyle}
          opts={opts}
        >
          <MediaVideo src={src} />
        </MediaWrapper>
      )
    }
  }

  // img
  if (looksLikeSingleTagBlock(html, 'img')) {
    const srcRaw = extractAttr(html, 'src')
    if (srcRaw && isSafeHref(srcRaw) && isSafeMediaSrc(srcRaw)) {
      const resolved = resolveHref(srcRaw, opts.activeDocumentPath)
      const src = applyMediaProxySrc(resolved)
      const alt = extractAttr(html, 'alt')
      const width = parseHtmlNumberAttr(extractAttr(html, 'width'))
      const height = parseHtmlNumberAttr(extractAttr(html, 'height'))

      return (
        <MediaWrapper
          type="image"
          srcRaw={srcRaw}
          startLine={t.startLine}
          endLine={t.endLine || t.startLine}
          highlightClass={highlightClass}
          highlightStyle={highlightStyle}
          opts={opts}
        >
          <MediaImage src={src} alt={alt} width={width} height={height} />
        </MediaWrapper>
      )
    }
  }

  // Safe HTML or Raw Code
  if (/^<a\b[^>]*>\s*<\/a>$/i.test(html) && !extractAttr(html, 'href')) {
    const idRaw = extractAttr(html, 'id')
    const id = String(idRaw || '').trim()
    const safe = id && /^[A-Za-z0-9^][A-Za-z0-9^:._-]{0,255}$/.test(id) ? id : ''
    if (safe) {
      return (
        <MarkdownBlockContainer
          as="a"
          className="block h-0 scroll-mt-16"
          highlightClass={highlightClass}
          highlightStyle={highlightStyle}
          startLine={t.startLine}
          endLine={t.endLine}
          id={safe}
          aria-hidden
        >
          {''}
        </MarkdownBlockContainer>
      )
    }
  }

  const safeHtml = renderSafeHtmlBlock(html, {
    activeDocumentPath: opts.activeDocumentPath,
    uiPanelTextFontClass: opts.uiPanelTextFontClass,
    uiPanelMonospaceTextClass: opts.uiPanelMonospaceTextClass,
    markdownPresentationMode: opts.markdownPresentationMode,
    renderNodeText: (text, key) => <React.Fragment key={key}>{text}</React.Fragment>,
    fragmentOptions:
      opts.markdownPresentationMode && fragmentsEnabled
        ? {
            enabled: true,
            currentStep: fragmentStep,
            classNames: fragmentClassNames || [],
            tags: fragmentTags || [],
          }
        : null,
  })

  if (safeHtml) {
    return (
      <MarkdownBlockContainer
        as="section"
        className={
          [
            'mt-3 mb-3 relative group',
            gutterEnabled ? MARKDOWN_BLOCK_GUTTER_PADDING_LEFT_CLASS : '',
            gutterEnabled ? MARKDOWN_BLOCK_GUTTER_PADDING_RIGHT_CLASS : '',
            dnd.isDragging ? 'opacity-60' : '',
          ]
            .filter(Boolean)
            .join(' ')
        }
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
        {safeHtml}
      </MarkdownBlockContainer>
    )
  }

  return (
    <MarkdownBlockContainer
      as="section"
      className={
        [
          'mt-3 mb-3 relative group',
          gutterEnabled ? MARKDOWN_BLOCK_GUTTER_PADDING_LEFT_CLASS : '',
          gutterEnabled ? MARKDOWN_BLOCK_GUTTER_PADDING_RIGHT_CLASS : '',
          dnd.isDragging ? 'opacity-60' : '',
        ]
          .filter(Boolean)
          .join(' ')
      }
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
      <pre className="p-3 rounded border border-gray-200 bg-gray-50 overflow-auto">
        <code className={opts.uiPanelMonospaceTextClass}>{html}</code>
      </pre>
    </MarkdownBlockContainer>
  )
})
