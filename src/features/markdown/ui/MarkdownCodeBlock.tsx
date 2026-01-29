import React, { useMemo, useState } from 'react'
import type { TokensCode } from './MarkdownTokens'
import type { TokenWithLines } from '@/features/markdown/ui/markdownPreviewLex'
import { MermaidDiagram } from '@/features/panels/views/preview-panel/ui/MermaidDiagram'
import PreviewOverlay from '@/features/panels/views/preview-panel/ui/PreviewOverlay'
import type { RenderOpts } from './MarkdownRendererTypes'
import { parseCodeInfoMeta } from './markdownCodeInfo'
import { MarkdownBlockContainer } from './MarkdownBlockContainer'
import * as hljsModule from 'highlight.js'
import { Check, Columns, Copy, Eye, LayoutPanelTop, Map } from 'lucide-react'
import { UI_THEME_TOKENS } from '@/lib/ui/theme-tokens'
import { UI_COPY } from '@/lib/config'
import { parseAnnotatedCode, type AnnotatedCodeRow } from './markdownAnnotatedCode'
import { mergeMermaidInitConfig, splitMermaidBlockFrontmatter } from './mermaidBlockFrontmatter'
import IconButton from '@/components/IconButton'
import { ErrorFeedback } from '@/components/ui/ErrorFeedback'
import { uiPrimaryIconActiveClassName } from '@/features/graph-data-table/ui/GraphDataTableToolbarStyles'
import { useGraphStore } from '@/hooks/useGraphStore'
import { getIconSizeClass } from '@/lib/ui'
import {
  MARKDOWN_BLOCK_GUTTER_PADDING_LEFT_CLASS,
  MARKDOWN_BLOCK_GUTTER_PADDING_RIGHT_CLASS,
  MarkdownBlockDropMarkers,
  MarkdownBlockGutterControls,
  useMarkdownLineBlockDnD,
} from './MarkdownBlockGutter'

const HLJS_STYLE_ID = 'kg-hljs-theme'
const HLJS_THEME_CSS = `
/* Light Theme (GitHub-like) */
.hljs { color: #24292f; background: transparent; }
.hljs-comment, .hljs-quote { color: #6e7781; font-style: italic; }
.hljs-keyword, .hljs-selector-tag, .hljs-literal, .hljs-title, .hljs-section { color: #cf222e; }
.hljs-string, .hljs-attribute, .hljs-symbol, .hljs-bullet { color: #0a3069; }
.hljs-number, .hljs-meta, .hljs-built_in { color: #953800; }
.hljs-function, .hljs-params { color: #8250df; }
.hljs-addition { color: #1a7f37; background-color: #dafbe1; }
.hljs-deletion { color: #cf222e; background-color: #ffebe9; }

/* Dark Theme (GitHub Dark-like) */
.dark .hljs { color: #c9d1d9; background: transparent; }
.dark .hljs-comment, .dark .hljs-quote { color: #8b949e; }
.dark .hljs-keyword, .dark .hljs-selector-tag, .dark .hljs-literal, .dark .hljs-title, .dark .hljs-section { color: #ff7b72; }
.dark .hljs-string, .dark .hljs-attribute, .dark .hljs-symbol, .dark .hljs-bullet { color: #a5d6ff; }
.dark .hljs-number, .dark .hljs-meta, .dark .hljs-built_in { color: #d2a8ff; }
.dark .hljs-function, .dark .hljs-params { color: #d2a8ff; }
.dark .hljs-addition { color: #3fb950; background-color: rgba(46, 160, 67, 0.15); }
.dark .hljs-deletion { color: #f85149; background-color: rgba(218, 54, 51, 0.15); }
`

type HljsApi = import('highlight.js').HLJSApi

const resolveHljsApi = (): HljsApi | null => {
  const m = hljsModule as unknown as Record<string, unknown>
  const candidate = (m as { default?: unknown }).default ?? (m as { HighlightJS?: unknown }).HighlightJS ?? m
  const api = candidate as Partial<HljsApi>
  if (typeof api.highlight !== 'function') return null
  if (typeof api.highlightAuto !== 'function') return null
  if (typeof api.getLanguage !== 'function') return null
  return candidate as HljsApi
}

const escapeHtml = (text: string): string =>
  String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

type MarkdownCodeBlockProps = {
  token: TokenWithLines
  highlightClass: string
  opts: RenderOpts
  wrapClass: string
  highlightStyle?: React.CSSProperties
  fragmentStep?: number
  annotateDisplayMode?: 'inline' | 'beside' | 'render'
}

type AnnotateDisplayMode = 'inline' | 'beside' | 'render'

const buildGeoReq = (args: {
  activeDocumentPath: string
  lang: 'geojson' | 'json'
  text: string
  startLine: number
  endLine: number
}) => {
  return {
    sourceDocumentPath: args.activeDocumentPath,
    codeBlock: { lang: args.lang, text: args.text, startLine: args.startLine, endLine: args.endLine },
  }
}

const isRenderableGeoJsonCodeBlock = (args: {
  lang: 'geojson' | 'json'
  req: { sourceDocumentPath: string; codeBlock: { lang: 'geojson' | 'json'; text: string; startLine: number; endLine: number } }
  isGeoJsonCodeBlock?: ((req: any) => boolean) | undefined
}): boolean => {
  if (args.lang === 'geojson') return true
  if (args.lang !== 'json') return false
  if (typeof args.isGeoJsonCodeBlock !== 'function') return false
  try {
    return !!args.isGeoJsonCodeBlock(args.req)
  } catch {
    return false
  }
}

function AnnotateDisplayModeToggle(props: {
  baseMode: AnnotateDisplayMode
  mode: AnnotateDisplayMode
  setMode: (mode: AnnotateDisplayMode) => void
  clearOverride: () => void
}) {
  const { baseMode, mode, setMode, clearOverride } = props

  const base = `p-1.5 rounded-md ${UI_THEME_TOKENS.button.text} ${UI_THEME_TOKENS.button.hoverBg} transition-colors`
  const active = `p-1.5 rounded-md ${UI_THEME_TOKENS.panel.bg} shadow-sm ${UI_THEME_TOKENS.button.activeText} transition-colors`

  const onPick = (next: AnnotateDisplayMode) => {
    if (next === baseMode) {
      clearOverride()
      return
    }
    setMode(next)
  }

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        aria-label="Show annotations beside code"
        title="Beside"
        className={mode === 'beside' ? active : base}
        aria-current={mode === 'beside' ? 'true' : undefined}
        onClick={() => onPick('beside')}
      >
        <Columns className="w-3.5 h-3.5" strokeWidth={1.5} />
      </button>
      <button
        type="button"
        aria-label="Show annotations inline"
        title="Inline"
        className={mode === 'inline' ? active : base}
        aria-current={mode === 'inline' ? 'true' : undefined}
        onClick={() => onPick('inline')}
      >
        <LayoutPanelTop className="w-3.5 h-3.5" strokeWidth={1.5} />
      </button>
      <button
        type="button"
        aria-label="Render code block output"
        title="Render"
        className={mode === 'render' ? active : base}
        aria-current={mode === 'render' ? 'true' : undefined}
        onClick={() => onPick('render')}
      >
        <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
      </button>
    </div>
  )
}

function GeoJsonGeoPanelRenderer(props: {
  lang: 'geojson' | 'json'
  text: string
  startLine: number
  endLine: number
  opts: RenderOpts
  monospaceCodeClass: string
}) {
  const { lang, text, startLine, endLine, opts, monospaceCodeClass } = props
  const integration = opts.geoDatasetIntegration
  const isGeoJsonCodeBlock = integration?.isGeoJsonCodeBlock
  const register = integration?.registerGeoJsonFeatureCollection
  const requestOpen = integration?.requestOpenGeoPanel
  const renderGeo = integration?.renderGeoJsonFeatureCollection

  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false)

  const [state, setState] = useState<'idle' | 'registering' | 'registered' | 'error'>('idle')
  const [error, setError] = useState<string | null>(null)

  const trimmed = String(text || '').trim()
  const req = React.useMemo(
    () => buildGeoReq({ activeDocumentPath: opts.activeDocumentPath, lang, text, startLine, endLine }),
    [endLine, lang, opts.activeDocumentPath, startLine, text],
  )

  const shouldTreatAsGeoJson = isRenderableGeoJsonCodeBlock({ lang, req, isGeoJsonCodeBlock })

  if (typeof window === 'undefined') {
    return (
      <div className="relative overflow-auto p-4 bg-white dark:bg-[#0d1117]">
        <pre className={`m-0 p-0 bg-transparent whitespace-pre ${monospaceCodeClass}`}>
          <HighlightedCode code={text} lang={lang} highlightLines={null} />
        </pre>
      </div>
    )
  }

  const canAttemptRegister = shouldTreatAsGeoJson && !!trimmed && typeof register === 'function'
  const canOpenPanel = typeof requestOpen === 'function'

  React.useEffect(() => {
    if (!canAttemptRegister) return
    let cancelled = false
    setState('registering')
    setError(null)
    Promise.resolve(
      register(req),
    )
      .then(res => {
        if (cancelled) return
        if (res && res.ok) {
          setState('registered')
          return
        }
        setState('error')
        setError((res && typeof res.error === 'string' && res.error.trim()) ? res.error.trim() : 'Registration failed')
      })
      .catch(err => {
        if (cancelled) return
        setState('error')
        if (err && typeof err === 'object' && 'message' in err) {
          const msg = (err as { message?: unknown }).message
          setError(String(msg || 'Registration failed'))
          return
        }
        setError('Registration failed')
      })
    return () => {
      cancelled = true
    }
  }, [canAttemptRegister, endLine, lang, opts.activeDocumentPath, register, startLine, text])

  if (!trimmed) {
    return (
      <section className="w-full h-[120px] flex items-center justify-center">
        <div className={`text-xs ${UI_THEME_TOKENS.text.tertiary}`}>Empty GeoJSON block.</div>
      </section>
    )
  }

  if (!shouldTreatAsGeoJson) {
    return (
      <div className="relative overflow-auto p-4 bg-white dark:bg-[#0d1117]">
        <pre className={`m-0 p-0 bg-transparent whitespace-pre ${monospaceCodeClass}`}>
          <HighlightedCode code={text} lang={lang} highlightLines={null} />
        </pre>
      </div>
    )
  }

  const createMapNode = (): React.ReactNode | null => {
    if (!renderGeo) return null
    try {
      return renderGeo(req)
    } catch (err) {
      throw err
    }
  }

  const { mapNode, mapError } = React.useMemo(() => {
    if (!shouldTreatAsGeoJson) {
      return { mapNode: null as React.ReactNode | null, mapError: null as unknown }
    }
    if (!renderGeo) {
      return {
        mapNode: null as React.ReactNode | null,
        mapError: new Error('Map preview unavailable'),
      }
    }
    try {
      const node = renderGeo(req)
      if (!node) return { mapNode: null as React.ReactNode | null, mapError: new Error('GeoJSON renderer returned no output') }
      return { mapNode: node, mapError: null as unknown }
    } catch (err) {
      return { mapNode: null as React.ReactNode | null, mapError: err }
    }
  }, [renderGeo, req, shouldTreatAsGeoJson])

  const fallbackNode = (
        <div className="relative overflow-auto p-4 bg-white dark:bg-[#0d1117]">
          <pre className={`m-0 p-0 bg-transparent whitespace-pre ${monospaceCodeClass}`}>
            <HighlightedCode code={text} lang={lang} highlightLines={null} />
          </pre>
        </div>
      )
  const effectiveNode = mapNode ?? fallbackNode

  const mapFrameClass = opts.markdownPresentationMode ? 'w-full h-[420px]' : 'w-full h-[320px]'

  return (
    <section className="w-full">
      {mapError ? (
        <div className="mb-2">
          <ErrorFeedback title="GeoJSON render failed" error={mapError} variant="compact" className="mt-0 mb-2" />
          {canOpenPanel && (
            <div className="flex items-center justify-end">
              <IconButton
                className={`App-toolbar__btn ${uiPrimaryIconActiveClassName}`}
                title={UI_COPY.geospatialModeOnTitle}
                onClick={() => requestOpen?.()}
                showTooltip
              >
                <Map className="w-4 h-4 LaunchButton__icon" aria-hidden="true" strokeWidth={1.5} />
              </IconButton>
            </div>
          )}
        </div>
      ) : null}
      <div className="w-full">
        {mapNode ? (
          <>
            <figure
              className="m-0 p-0 w-full"
              onClick={() => {
                if (opts.markdownPresentationMode) {
                  setIsFullscreenOpen(true)
                  return
                }
                if (opts.previewOverlayScope === 'container') {
                  setIsFullscreenOpen(true)
                  return
                }
                requestOpen?.()
              }}
              role="figure"
              aria-label="GeoJSON map"
            >
              <div className={mapFrameClass}>{effectiveNode}</div>
              <figcaption className="sr-only">GeoJSON map preview</figcaption>
            </figure>
            <PreviewOverlay
              open={isFullscreenOpen}
              onClose={() => setIsFullscreenOpen(false)}
              scope={opts.previewOverlayScope}
              portalTarget={opts.previewOverlayPortalTarget}
            >
              <div className="w-[min(1200px,calc(100vw-40px))] h-[min(720px,calc(100vh-80px))]">
                {(() => {
                  try {
                    const node = createMapNode()
                    if (node) return <div className="w-full h-full">{node}</div>
                    return <ErrorFeedback title="GeoJSON render failed" error="GeoJSON renderer returned no output" className="mt-0" />
                  } catch (err) {
                    return <ErrorFeedback title="GeoJSON render failed" error={err} className="mt-0" />
                  }
                })()}
              </div>
            </PreviewOverlay>
          </>
        ) : (
          effectiveNode
        )}
      </div>
      {(canAttemptRegister || canOpenPanel) && (
        <div className="mt-2 flex items-center justify-between gap-2">
          <div className={`text-xs ${UI_THEME_TOKENS.text.tertiary}`}>
            {state === 'registering'
              ? 'Registering GeoJSON as a map layer…'
              : state === 'registered'
                ? 'GeoJSON registered.'
                : state === 'error'
                  ? error || 'GeoJSON registration failed.'
                  : 'GeoJSON ready.'}
          </div>
          <IconButton
            className={`App-toolbar__btn ${uiPrimaryIconActiveClassName}`}
            title={UI_COPY.geospatialModeOnTitle}
            onClick={() => requestOpen?.()}
            disabled={!canOpenPanel}
            showTooltip
          >
            <Map className="w-4 h-4 LaunchButton__icon" aria-hidden="true" strokeWidth={1.5} />
          </IconButton>
        </div>
      )}
    </section>
  )
}

function ClipboardCopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        setCopied(false)
        timerRef.current = null
      }, 2000)
    })
  }

  return (
    <button
      aria-label="Copy code to clipboard"
      className={`btn btn-sm tooltipped tooltipped-nw p-1.5 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors ${UI_THEME_TOKENS.text.secondary}`}
      onClick={handleCopy}
      type="button"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-green-500" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </button>
  )
}

const HighlightedCode = React.memo(({ code, lang, highlightLines }: { code: string; lang: string; highlightLines: Set<number> | null }) => {
  const highlighted = useMemo(() => {
    const hljs = resolveHljsApi()
    if (!hljs) return escapeHtml(code)
    let html = ''
    if (lang && hljs.getLanguage(lang)) {
      try {
        html = hljs.highlight(code, { language: lang }).value
      } catch {
        html = hljs.highlightAuto(code).value
      }
    } else {
      html = hljs.highlightAuto(code).value
    }
    
    // If no line highlighting, return as is
    if (!highlightLines) return html
    
    // Split by newlines to apply highlighting
    // Note: hljs output might contain spans spanning multiple lines, which makes this tricky.
    // A robust solution would need a proper tokenizer or a plugin.
    // For now, we'll try a simpler approach: wrap the whole thing in a div and use CSS/JS to highlight lines? 
    // Or just render lines individually if possible?
    // Rendering lines individually breaks multi-line tokens (like comments).
    // So we should stick to the block rendering but maybe add a background overlay for lines?
    return html
  }, [code, lang, highlightLines])

  return (
    <div className="relative">
      {highlightLines && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {code.split('\n').map((_, i) => (
            <div 
              key={i} 
              className={`w-full h-[1.5em] ${highlightLines.has(i + 1) ? 'bg-yellow-100/30 dark:bg-yellow-500/10 border-l-2 border-yellow-500' : ''}`}
            />
          ))}
        </div>
      )}
      <code
        className={`hljs language-${lang} !bg-transparent !p-0 block leading-[1.5em] relative z-10`}
        dangerouslySetInnerHTML={{ __html: highlighted }}
      />
    </div>
  )
})

const AnnotatedRow = React.memo(({ row, lang, wrapClass, isBeside, textSizeClass }: { row: AnnotatedCodeRow; lang: string; wrapClass: string; isBeside: boolean; textSizeClass: string }) => {
  if (!row.code.trim() && !row.annotation) return null

  // For Inline mode (!isBeside), we want to show Annotation then Code to match source order if that's preferred,
  // OR we keep it as is.
  // User request: "when Inline, show the code as-is from source without reordering".
  // If source is:
  // // Annotation
  // Code
  // Then we should render Annotation first.
  // But AnnotatedCodeRow splits by patterns.
  // Let's swap the render order for !isBeside.
  
  const codeBlock = (
    <div className={`annotate-code flex-1 min-w-0 p-4 bg-white dark:bg-[#0d1117] overflow-x-auto ${!isBeside && row.annotation ? 'border-b border-dashed border-gray-200 dark:border-gray-800' : ''}`}>
      <pre className={`m-0 p-0 bg-transparent ${wrapClass} ${textSizeClass}`}>
        <HighlightedCode code={row.code} lang={lang} highlightLines={null} />
      </pre>
    </div>
  )

  const annotationBlock = row.annotation ? (
    <div className={`annotate-note flex-shrink-0 p-4 bg-gray-50 dark:bg-gray-900/50 text-xs text-gray-600 dark:text-gray-400 ${isBeside ? 'w-full lg:w-72 border-t lg:border-t-0 lg:border-l' : 'w-full'} border-gray-100 dark:border-gray-800`}>
      <div className="prose prose-xs max-w-none dark:prose-invert">
        <p className="whitespace-pre-wrap leading-relaxed m-0">{row.annotation}</p>
      </div>
    </div>
  ) : null

  return (
    <div className={`annotate-row flex ${isBeside ? 'flex-col lg:flex-row-reverse' : 'flex-col'} border-b border-gray-100 dark:border-gray-800 last:border-0 group/row relative transition-shadow duration-200`}>
      {/* Hover border overlay */}
      <div className="absolute inset-0 pointer-events-none border-2 border-transparent group-hover/row:border-blue-500 z-10 transition-colors duration-200" />
      
      {/* 
        Unified render order: Annotation then Code.
        - Inline: flex-col -> Annotation top, Code bottom.
        - Beside (mobile): flex-col -> Annotation top, Code bottom.
        - Beside (desktop): flex-row-reverse -> Code left, Annotation right.
      */}
      {annotationBlock}
      {codeBlock}
    </div>
  )
})

export const MarkdownCodeBlock = React.memo(function MarkdownCodeBlock({
  token: t,
  highlightClass,
  opts,
  wrapClass,
  highlightStyle,
  annotateDisplayMode,
}: MarkdownCodeBlockProps) {
  const uiIconScale = useGraphStore(s => s.uiIconScale)
  const uiIconStrokeWidth = useGraphStore(s => s.uiIconStrokeWidth)
  const iconSizeClass = getIconSizeClass(uiIconScale)

  const containerRef = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    if (typeof document === 'undefined') return
    if (document.getElementById(HLJS_STYLE_ID)) return
    const styleEl = document.createElement('style')
    styleEl.id = HLJS_STYLE_ID
    styleEl.textContent = HLJS_THEME_CSS
    document.head.appendChild(styleEl)
  }, [])

  const c = t as unknown as TokensCode & { info?: string }
  const codeText = String((c as { text?: unknown }).text ?? '')
  const meta = parseCodeInfoMeta(c)
  const lang = String(meta.lang || '').trim().toLowerCase()
  const isMermaidLang = lang === 'mermaid' || lang === 'mmd'

  const isGeoJsonRenderable = React.useMemo(() => {
    const integration = opts.geoDatasetIntegration
    const normalizedLang: 'geojson' | 'json' | null =
      lang === 'geojson' ? 'geojson' : lang === 'json' ? 'json' : null
    const req = buildGeoReq({
      activeDocumentPath: opts.activeDocumentPath,
      lang: normalizedLang || 'json',
      text: codeText,
      startLine: t.startLine,
      endLine: t.endLine || t.startLine,
    })
    if (normalizedLang) {
      return isRenderableGeoJsonCodeBlock({
        lang: normalizedLang,
        req,
        isGeoJsonCodeBlock: integration?.isGeoJsonCodeBlock,
      })
    }
    if (integration && typeof integration.isGeoJsonCodeBlock === 'function') {
      try {
        return !!integration.isGeoJsonCodeBlock(req)
      } catch {
        return false
      }
    }
    return false
  }, [codeText, lang, opts.activeDocumentPath, opts.geoDatasetIntegration, t.endLine, t.startLine])

  const mermaidBlock = useMemo(() => {
    if (!isMermaidLang) return null
    return splitMermaidBlockFrontmatter(codeText)
  }, [codeText, isMermaidLang])
  
  // Parse line highlighting from meta.info (e.g. "ts {1-3,5}")
  const highlightLines = useMemo(() => {
    const info = c.info || ''
    const match = info.match(/\{([\d,-]+)\}/)
    if (!match) return null
    const rangeStr = match[1]
    const lines = new Set<number>()
    rangeStr.split(',').forEach(part => {
      const [start, end] = part.split('-').map(n => parseInt(n, 10))
      if (!isNaN(start)) {
        if (!isNaN(end)) {
          for (let i = start; i <= end; i++) lines.add(i)
        } else {
          lines.add(start)
        }
      }
    })
    return lines
  }, [c.info])
  const defaultMode: AnnotateDisplayMode = annotateDisplayMode ?? 'inline'
  const baseMode: AnnotateDisplayMode = isGeoJsonRenderable ? 'render' : defaultMode
  const [localMode, setLocalMode] = React.useState<AnnotateDisplayMode>(() => baseMode)
  const [localOverride, setLocalOverride] = React.useState(false)

  React.useEffect(() => {
    if (!localOverride) return
    if (localMode !== baseMode) return
    setLocalOverride(false)
  }, [baseMode, localMode, localOverride])

  React.useEffect(() => {
    if (localOverride) return
    setLocalMode(baseMode)
  }, [baseMode, localOverride])

  const clearOverride = React.useCallback(() => {
    setLocalOverride(false)
    setLocalMode(baseMode)
  }, [baseMode])

  const effectiveViewMode = localMode
  const isRender = effectiveViewMode === 'render'
  const isBeside = effectiveViewMode === 'beside'
  const monospaceCodeClass = React.useMemo(() => {
    const base = String(opts.uiPanelMonospaceTextClass || '').trim() || 'font-mono text-xs'
    return opts.markdownPresentationMode ? `${base} text-xl` : base
  }, [opts.markdownPresentationMode, opts.uiPanelMonospaceTextClass])

  // Parse for annotation view if needed
  const annotatedRows = useMemo(() => {
    if (isMermaidLang) return null
    // Attempt to parse annotations regardless of mode, but fallback to raw if empty
    const rows = parseAnnotatedCode(codeText, lang, t.startLine)
    // If no annotations found (single row with null annotation), we might treat it differently
    if (rows.length === 1 && !rows[0].annotation) return null
    return rows
  }, [codeText, isMermaidLang, lang, t.startLine])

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

  const figureClassName = `rounded-lg border ${UI_THEME_TOKENS.panel.border} ${UI_THEME_TOKENS.panel.bg} overflow-hidden shadow-sm highlight highlight-source-${lang} transition-shadow duration-200`

  const figureInner = (
    <>
      <header
        className={`flex items-center justify-between px-3 py-1.5 border-b ${UI_THEME_TOKENS.panel.border} bg-gray-50/50 dark:bg-gray-800/50`}
      >
        <span className="flex-1 font-mono text-xs text-gray-600 dark:text-gray-400 font-semibold uppercase">{lang || 'text'}</span>

        <div className="flex items-center gap-2">
          <AnnotateDisplayModeToggle
            baseMode={baseMode}
            mode={localMode}
            setMode={next => {
              setLocalOverride(true)
              setLocalMode(next)
            }}
            clearOverride={clearOverride}
          />
          <ClipboardCopyButton text={codeText} />
        </div>
      </header>

      {isRender ? (
        <div className="relative overflow-hidden bg-white dark:bg-[#0d1117]">
          {isMermaidLang ? (
            <MermaidDiagram
              code={mermaidBlock?.diagramCode ?? codeText}
              highlightClass={highlightClass}
              frontmatterConfig={mergeMermaidInitConfig(opts.mermaidFrontmatterConfig, mermaidBlock?.mergedInitConfig ?? null)}
              rootThemeMode={opts.rootThemeMode}
              overlayScope={opts.previewOverlayScope}
              overlayPortalTarget={opts.previewOverlayPortalTarget}
              variant="codeblock"
              enablePanZoom
            />
          ) : isGeoJsonRenderable && (opts.markdownPresentationMode || defaultMode === 'render' || lang === 'json') ? (
            <GeoJsonGeoPanelRenderer
              lang={lang === 'geojson' ? 'geojson' : 'json'}
              text={codeText}
              startLine={t.startLine}
              endLine={t.endLine || t.startLine}
              opts={opts}
              monospaceCodeClass={monospaceCodeClass}
            />
          ) : isGeoJsonRenderable ? (
            <div className="relative overflow-auto p-4">
              <pre className={`m-0 p-0 bg-transparent ${wrapClass} ${monospaceCodeClass}`}>
                <HighlightedCode code={codeText} lang={lang} highlightLines={highlightLines} />
              </pre>
            </div>
          ) : (
            <div className="relative overflow-auto p-4">
              <pre className={`m-0 p-0 bg-transparent ${wrapClass} ${monospaceCodeClass}`}>
                <HighlightedCode code={codeText} lang={lang} highlightLines={highlightLines} />
              </pre>
            </div>
          )}
        </div>
      ) : annotatedRows ? (
        <div className="flex flex-col bg-white dark:bg-[#0d1117]">
          {annotatedRows.map(row => (
            <AnnotatedRow
              key={row.id}
              row={row}
              lang={lang}
              wrapClass={wrapClass}
              isBeside={isBeside}
              textSizeClass={monospaceCodeClass}
            />
          ))}
        </div>
      ) : (
        <div className="relative overflow-auto p-4 bg-white dark:bg-[#0d1117]">
          <pre className={`m-0 p-0 bg-transparent ${wrapClass} ${monospaceCodeClass}`}>
            <HighlightedCode code={codeText} lang={lang} highlightLines={highlightLines} />
          </pre>
        </div>
      )}
    </>
  )

  if (!gutterEnabled) {
    return (
      <MarkdownBlockContainer
        as="figure"
        ref={containerRef}
        className={`my-4 ${figureClassName}`}
        highlightClass={highlightClass}
        highlightStyle={highlightStyle}
        startLine={t.startLine}
        endLine={t.endLine}
      >
        {figureInner}
      </MarkdownBlockContainer>
    )
  }

  const wrapperClassName = [
    'my-4 relative group',
    MARKDOWN_BLOCK_GUTTER_PADDING_LEFT_CLASS,
    MARKDOWN_BLOCK_GUTTER_PADDING_RIGHT_CLASS,
    dnd.isDragging ? 'opacity-60' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <MarkdownBlockContainer
      as="section"
      ref={containerRef}
      className={wrapperClassName}
      highlightClass={highlightClass}
      highlightStyle={highlightStyle}
      startLine={t.startLine}
      endLine={t.endLine}
      onDragOver={dnd.handleDragOver}
      onDragLeave={dnd.handleDragLeave}
      onDrop={dnd.handleDrop}
    >
      <MarkdownBlockDropMarkers dragState={dnd.dragState} />
      <MarkdownBlockGutterControls
        canInsertLine={canInsertLine}
        onInsertLine={() => opts.onInsertLineAfter?.(endLine)}
        canReorder={canReorder}
        onDragStart={dnd.handleDragStart}
        onDragEnd={dnd.handleDragEnd}
        iconSizeClass={iconSizeClass}
        iconStrokeWidth={uiIconStrokeWidth}
        labelReorder="Reorder line"
        labelInsert="Add line"
      />
      <figure className={figureClassName}>
        {figureInner}
      </figure>
    </MarkdownBlockContainer>
  )
})
