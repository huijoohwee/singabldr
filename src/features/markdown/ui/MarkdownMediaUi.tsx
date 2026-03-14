import React from 'react'
import { MAIN_PANEL_OPEN_EVENT } from '@/features/panels/utils/useMainPanelRect'
import { useGraphStore } from '@/hooks/useGraphStore'
import { applyMediaProxySrc, buildMarkdownPreviewMediaKey } from '@/features/markdown/ui/markdownPreviewLinks'
import { buildWebpageProxyUrl, isIframeDirectEmbedUrl } from '@/lib/render/richMediaEmbed'
import { UI_COPY } from '@/lib/config'
import type { RenderOpts } from './MarkdownRendererTypes'
import { getIconSizeClass } from '@/lib/ui'
import {
  MARKDOWN_BLOCK_GUTTER_PADDING_LEFT_CLASS,
  MARKDOWN_BLOCK_GUTTER_PADDING_RIGHT_CLASS,
  MarkdownBlockDropMarkers,
  MarkdownBlockGutterControls,
  useMarkdownLineBlockDnD,
} from './MarkdownBlockGutter'

type MediaWrapperProps = {
  type: string
  srcRaw: string
  startLine: number
  endLine?: number
  highlightClass: string
  highlightStyle?: React.CSSProperties
  opts: RenderOpts
  children: React.ReactNode
  className?: string
}

export const MediaWrapper = ({
  type,
  srcRaw,
  startLine,
  endLine,
  highlightClass,
  highlightStyle,
  opts,
  children,
  className,
}: MediaWrapperProps) => {
  const setMarkdownPreviewActiveMediaKey = useGraphStore(s => s.setMarkdownPreviewActiveMediaKey)
  const uiIconScale = useGraphStore(s => s.uiIconScale)
  const uiIconStrokeWidth = useGraphStore(s => s.uiIconStrokeWidth)
  const iconSizeClass = getIconSizeClass(uiIconScale)
  const safeEndLine = endLine || startLine

  const blockControlsAllowed =
    !opts.markdownPresentationMode &&
    !!opts.viewerBlockEditingEnabled &&
    opts.markdownBlockControlsEnabled !== false
  const canInsertLine = blockControlsAllowed && !!opts.onInsertLineAfter && Number.isFinite(safeEndLine)
  const canReorder = blockControlsAllowed && !!opts.onReorderLineBlock && Number.isFinite(startLine)
  const gutterEnabled = (canInsertLine || canReorder) && opts.markdownBlockGutterEnabled !== false

  const dnd = useMarkdownLineBlockDnD({
    enabled: canReorder,
    targetStartLine: startLine,
    targetEndLine: safeEndLine,
    onReorder: (source, target, position) => opts.onReorderLineBlock?.(source, target, position),
  })

  const handleDoubleClick = () => {
    if (opts.previewOverlayScope === 'container') return
    try {
      const key = buildMarkdownPreviewMediaKey(type, startLine, srcRaw)
      setMarkdownPreviewActiveMediaKey(key)
    } catch {
      void 0
    }
    try {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent(MAIN_PANEL_OPEN_EVENT, { detail: { tab: 'preview' as const } }),
        )
      }
    } catch {
      void 0
    }
  }

  return (
    <figure
      className={
        [
          'mt-4 mb-4 mx-0 relative group',
          gutterEnabled ? MARKDOWN_BLOCK_GUTTER_PADDING_LEFT_CLASS : '',
          gutterEnabled ? MARKDOWN_BLOCK_GUTTER_PADDING_RIGHT_CLASS : '',
          dnd.isDragging ? 'opacity-60' : '',
          highlightClass,
          className,
        ]
          .filter(Boolean)
          .join(' ')
      }
      data-start-line={startLine}
      data-end-line={safeEndLine}
      onDoubleClick={handleDoubleClick}
      style={highlightStyle}
      onDragOver={dnd.handleDragOver}
      onDragLeave={dnd.handleDragLeave}
      onDrop={dnd.handleDrop}
    >
      {gutterEnabled && (
        <>
          <MarkdownBlockDropMarkers dragState={dnd.dragState} />
          <MarkdownBlockGutterControls
            canInsertLine={canInsertLine}
            onInsertLine={() => opts.onInsertLineAfter?.(safeEndLine)}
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
      {children}
    </figure>
  )
}

export const MediaIframe = React.memo(function MediaIframe({
  src,
  title,
  presentationMode,
  deferLoad,
  embedMode,
  className,
  style,
}: {
  src: string
  title: string
  presentationMode: boolean
  deferLoad?: boolean
  embedMode?: 'auto' | 'direct'
  className?: string
  style?: React.CSSProperties
}) {
  const [error, setError] = React.useState(false)
  const [loaded, setLoaded] = React.useState<boolean>(() => {
    return deferLoad !== true
  })
  if (!src || error) {
    return <MediaErrorPlaceholder alt={title} />
  }
  const rawSrc = String(src || '').trim()

  const inferredKind = (() => {
    try {
      const u = rawSrc
      if (!u) return ''
      if (/^data:image\//i.test(u)) return /^data:image\/svg\+xml/i.test(u) ? 'svg' : 'image'
      const noHash = (u.split('#')[0] || u).split('?')[0] || u
      const lower = String(noHash).toLowerCase()
      if (lower.endsWith('.svg')) return 'svg'
      if (lower.endsWith('.png') || lower.endsWith('.jpg') || lower.endsWith('.jpeg') || lower.endsWith('.gif') || lower.endsWith('.webp')) return 'image'
      if (lower.endsWith('.mp4') || lower.endsWith('.webm') || lower.endsWith('.mov') || lower.endsWith('.m4v')) return 'video'
      if (lower.endsWith('.mp3') || lower.endsWith('.wav') || lower.endsWith('.m4a') || lower.endsWith('.ogg')) return 'audio'
      return ''
    } catch {
      return ''
    }
  })()

  if (inferredKind === 'image' || inferredKind === 'svg') {
    return <MediaImage src={rawSrc} alt={title} className={className} style={style} />
  }
  if (inferredKind === 'video') {
    return <MediaVideo src={rawSrc} className={className} style={style} />
  }

  const isDirectEmbed = embedMode === 'direct' ? true : isIframeDirectEmbedUrl(rawSrc)
  const iframeSrc = (() => {
    return isDirectEmbed ? rawSrc : buildWebpageProxyUrl(rawSrc)
  })()

  return (
    <div className={presentationMode ? 'aspect-video w-full' : 'aspect-video w-full max-w-xl'}>
      {loaded ? (
        <iframe
          src={iframeSrc}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          sandbox={
            isDirectEmbed
              ? 'allow-scripts allow-same-origin allow-forms allow-popups allow-presentation'
              : 'allow-scripts allow-presentation'
          }
          referrerPolicy="no-referrer"
          loading="lazy"
          className={['w-full h-full rounded border border-gray-200', className].filter(Boolean).join(' ') || undefined}
          style={style}
          onError={() => setError(true)}
        />
      ) : (
        <div className="w-full h-full rounded border border-gray-200 bg-black/5 flex items-center justify-center">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="text-xs px-3 py-2 rounded border border-gray-300 bg-white hover:bg-gray-50"
              onClick={() => setLoaded(true)}
            >
              {UI_COPY.markdownMediaLoadEmbedLabel}
            </button>
            <a
              className="text-xs underline text-gray-700"
              href={rawSrc}
              target="_blank"
              rel="noreferrer"
            >
              {UI_COPY.markdownMediaOpenInNewTabLabel}
            </a>
          </div>
        </div>
      )}
    </div>
  )
})

export const MediaVideo = ({
  src,
  poster,
  autoPlay,
  muted,
  loop,
  playsInline,
  controls,
  className,
  style,
}: {
  src: string
  poster?: string
  autoPlay?: boolean
  muted?: boolean
  loop?: boolean
  playsInline?: boolean
  controls?: boolean
  className?: string
  style?: React.CSSProperties
}) => {
  const [error, setError] = React.useState(false)
  const primarySrc = applyMediaProxySrc(src)
  const [useFallback, setUseFallback] = React.useState(false)
  const activeSrc = useFallback ? src : primarySrc
  if (!src || error) {
    return <MediaErrorPlaceholder alt="Video" />
  }
  const showControls = controls === true ? true : autoPlay || loop ? false : true
  return (
    <video
      controls={showControls}
      className={['w-full max-w-full rounded border border-gray-200', className].filter(Boolean).join(' ') || undefined}
      style={style}
      src={activeSrc}
      poster={poster || undefined}
      autoPlay={autoPlay || undefined}
      muted={muted || undefined}
      loop={loop || undefined}
      playsInline={playsInline || undefined}
      onError={() => {
        if (!useFallback && primarySrc !== src) {
          setUseFallback(true)
          return
        }
        setError(true)
      }}
    />
  )
}

const MediaErrorPlaceholder = ({ alt }: { alt?: string }) => {
  const prefix = UI_COPY.markdownMediaErrorPrefix
  const label = alt ? `${prefix}: ${alt}` : prefix
  return (
    <div className="flex items-center justify-center w-full max-w-xl h-32 rounded border border-dashed border-red-300 bg-red-50 text-[11px] text-red-700 px-3 text-center">
      <span>{label}</span>
    </div>
  )
}

export const MediaImage = ({
  src,
  alt,
  width,
  height,
  className,
  style: styleProp,
}: {
  src?: string
  alt: string
  width?: number | null
  height?: number | null
  className?: string
  style?: React.CSSProperties
}) => {
  const [error, setError] = React.useState(false)
  const style: React.CSSProperties = { ...(styleProp || {}) }
  if (width) {
    style.width = `${Math.round(width)}px`
    style.maxWidth = '100%'
  }
  if (height) style.height = `${Math.round(height)}px`
  const primarySrc = applyMediaProxySrc(src || '')
  const [useFallback, setUseFallback] = React.useState(false)
  const activeSrc = useFallback ? (src || '') : primarySrc
  if (!src || error) {
    return <MediaErrorPlaceholder alt={alt} />
  }
  return (
    <img
      src={activeSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={Object.keys(style).length ? style : undefined}
      className={['block mx-auto max-w-full h-auto rounded border border-gray-200', className].filter(Boolean).join(' ') || undefined}
      onError={() => {
        if (!useFallback && primarySrc !== src) {
          setUseFallback(true)
          return
        }
        setError(true)
      }}
    />
  )
}
