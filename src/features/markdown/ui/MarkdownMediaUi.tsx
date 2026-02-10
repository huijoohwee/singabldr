import React from 'react'
import { MAIN_PANEL_OPEN_EVENT } from '@/features/panels/utils/useMainPanelRect'
import { useGraphStore } from '@/hooks/useGraphStore'
import { buildMarkdownPreviewMediaKey } from '@/features/markdown/ui/markdownPreviewLinks'
import { UI_COPY } from '@/lib/config'
import type { RenderOpts } from './MarkdownRendererTypes'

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
      className={['mt-4 mb-4', highlightClass, className].filter(Boolean).join(' ')}
      data-start-line={startLine}
      data-end-line={endLine || startLine}
      onDoubleClick={handleDoubleClick}
      style={highlightStyle}
    >
      {children}
    </figure>
  )
}

export const MediaIframe = ({
  src,
  title,
  presentationMode,
  deferLoad,
}: {
  src: string
  title: string
  presentationMode: boolean
  deferLoad?: boolean
}) => {
  const [error, setError] = React.useState(false)
  const [loaded, setLoaded] = React.useState<boolean>(() => {
    return deferLoad === false
  })
  if (!src || error) {
    return <MediaErrorPlaceholder alt={title} />
  }
  return (
    <div className={presentationMode ? 'aspect-video w-full' : 'aspect-video w-full max-w-xl'}>
      {loaded ? (
        <iframe
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          sandbox="allow-scripts allow-same-origin allow-presentation"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="w-full h-full rounded border border-gray-200"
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
              href={src}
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
}

export const MediaVideo = ({ src }: { src: string }) => {
  const [error, setError] = React.useState(false)
  if (!src || error) {
    return <MediaErrorPlaceholder alt="Video" />
  }
  return (
    <video
      controls
      className="w-full max-w-2xl rounded border border-gray-200"
      src={src}
      onError={() => setError(true)}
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
}: {
  src?: string
  alt: string
  width?: number | null
  height?: number | null
}) => {
  const [error, setError] = React.useState(false)
  const style: React.CSSProperties = {}
  if (width) {
    style.width = `${Math.round(width)}px`
    style.maxWidth = '100%'
  }
  if (height) style.height = `${Math.round(height)}px`
  if (!src || error) {
    return <MediaErrorPlaceholder alt={alt} />
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      style={Object.keys(style).length ? style : undefined}
      className="max-w-full h-auto rounded border border-gray-200"
      onError={() => setError(true)}
    />
  )
}
