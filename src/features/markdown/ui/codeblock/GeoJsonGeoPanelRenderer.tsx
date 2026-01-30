import React from 'react'
import { Map } from 'lucide-react'
import type { RenderOpts } from '@/features/markdown/ui/MarkdownRendererTypes'
import { uiPrimaryIconActiveClassName } from '@/features/graph-data-table/ui/GraphDataTableToolbarStyles'
import IconButton from '@/components/IconButton'
import PreviewOverlay from '@/features/panels/views/preview-panel/ui/PreviewOverlay'
import { ErrorFeedback } from '@/components/ui/ErrorFeedback'
import { UI_THEME_TOKENS } from '@/lib/ui/theme-tokens'
import { UI_COPY } from '@/lib/config'
import { HighlightedCode } from './HighlightedCode'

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

export function GeoJsonGeoPanelRenderer(props: {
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

  const [isFullscreenOpen, setIsFullscreenOpen] = React.useState(false)
  const [state, setState] = React.useState<'idle' | 'registering' | 'registered' | 'error'>('idle')
  const [error, setError] = React.useState<string | null>(null)

  const trimmed = String(text || '').trim()
  const req = React.useMemo(
    () => buildGeoReq({ activeDocumentPath: opts.activeDocumentPath, lang, text, startLine, endLine }),
    [endLine, lang, opts.activeDocumentPath, startLine, text],
  )

  const shouldTreatAsGeoJson = isRenderableGeoJsonCodeBlock({ lang, req, isGeoJsonCodeBlock })
  const canAttemptRegister = shouldTreatAsGeoJson && !!trimmed && typeof register === 'function'
  const canOpenPanel = typeof requestOpen === 'function'

  React.useEffect(() => {
    if (!canAttemptRegister) return
    let cancelled = false
    setState('registering')
    setError(null)
    Promise.resolve(register(req))
      .then(res => {
        if (cancelled) return
        if (res && res.ok) {
          setState('registered')
          return
        }
        setState('error')
        setError(res && typeof res.error === 'string' && res.error.trim() ? res.error.trim() : 'Registration failed')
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
  }, [canAttemptRegister, register, req])

  if (typeof window === 'undefined') {
    return (
      <section className="relative overflow-auto p-4 bg-white dark:bg-[#0d1117]">
        <pre className={`m-0 p-0 bg-transparent whitespace-pre ${monospaceCodeClass}`}>
          <HighlightedCode code={text} lang={lang} highlightLines={null} />
        </pre>
      </section>
    )
  }

  if (!trimmed) {
    return (
      <section className="w-full h-[120px] flex items-center justify-center">
        <p className={`text-xs ${UI_THEME_TOKENS.text.tertiary}`}>Empty GeoJSON block.</p>
      </section>
    )
  }

  if (!shouldTreatAsGeoJson) {
    return (
      <section className="relative overflow-auto p-4 bg-white dark:bg-[#0d1117]">
        <pre className={`m-0 p-0 bg-transparent whitespace-pre ${monospaceCodeClass}`}>
          <HighlightedCode code={text} lang={lang} highlightLines={null} />
        </pre>
      </section>
    )
  }

  const createMapNode = (): React.ReactNode | null => {
    if (!renderGeo) return null
    return renderGeo(req)
  }

  const { mapNode, mapError } = React.useMemo(() => {
    if (!renderGeo) {
      return { mapNode: null as React.ReactNode | null, mapError: new Error('Map preview unavailable') }
    }
    try {
      const node = renderGeo(req)
      if (!node) return { mapNode: null as React.ReactNode | null, mapError: new Error('GeoJSON renderer returned no output') }
      return { mapNode: node, mapError: null as unknown }
    } catch (err) {
      return { mapNode: null as React.ReactNode | null, mapError: err }
    }
  }, [renderGeo, req])

  const fallbackNode = (
    <section className="relative overflow-auto p-4 bg-white dark:bg-[#0d1117]">
      <pre className={`m-0 p-0 bg-transparent whitespace-pre ${monospaceCodeClass}`}>
        <HighlightedCode code={text} lang={lang} highlightLines={null} />
      </pre>
    </section>
  )

  const effectiveNode = mapNode ?? fallbackNode
  const mapFrameClass = opts.markdownPresentationMode ? 'w-full h-[420px]' : 'w-full h-[320px]'

  return (
    <section className="w-full">
      {mapError ? (
        <section className="mb-2">
          <ErrorFeedback title="GeoJSON render failed" error={mapError} variant="compact" className="mt-0 mb-2" />
          {canOpenPanel ? (
            <menu className="flex items-center justify-end" aria-label="GeoJSON actions">
              <IconButton
                className={`App-toolbar__btn ${uiPrimaryIconActiveClassName}`}
                title={UI_COPY.geospatialModeOnTitle}
                onClick={() => requestOpen?.()}
                showTooltip
              >
                <Map className="w-4 h-4 LaunchButton__icon" aria-hidden="true" strokeWidth={1.5} />
              </IconButton>
            </menu>
          ) : null}
        </section>
      ) : null}

      <section className="w-full">
        {mapNode ? (
          <>
            <figure
              className="m-0 p-0 w-full"
              onDoubleClick={() => {
                if (opts.markdownPresentationMode || opts.previewOverlayScope === 'container') {
                  setIsFullscreenOpen(true)
                  return
                }
                requestOpen?.()
              }}
              aria-label="GeoJSON map"
            >
              <section className={mapFrameClass}>{effectiveNode}</section>
              <figcaption className="sr-only">GeoJSON map preview</figcaption>
            </figure>
            <PreviewOverlay
              open={isFullscreenOpen}
              onClose={() => setIsFullscreenOpen(false)}
              scope={opts.previewOverlayScope}
              portalTarget={opts.previewOverlayPortalTarget}
            >
              <section className="w-[min(1200px,calc(100vw-40px))] h-[min(720px,calc(100vh-80px))]">
                {(() => {
                  try {
                    const node = createMapNode()
                    if (node) return <section className="w-full h-full">{node}</section>
                    return (
                      <ErrorFeedback
                        title="GeoJSON render failed"
                        error="GeoJSON renderer returned no output"
                        className="mt-0"
                      />
                    )
                  } catch (err) {
                    return <ErrorFeedback title="GeoJSON render failed" error={err} className="mt-0" />
                  }
                })()}
              </section>
            </PreviewOverlay>
          </>
        ) : (
          effectiveNode
        )}
      </section>

      {(canAttemptRegister || canOpenPanel) ? (
        <section className="mt-2 flex items-center justify-between gap-2">
          <p className={`m-0 text-xs ${UI_THEME_TOKENS.text.tertiary}`}>
            {state === 'registering'
              ? 'Registering GeoJSON as a map layer…'
              : state === 'registered'
                ? 'GeoJSON registered.'
                : state === 'error'
                  ? error || 'GeoJSON registration failed.'
                  : 'GeoJSON ready.'}
          </p>
          <IconButton
            className={`App-toolbar__btn ${uiPrimaryIconActiveClassName}`}
            title={UI_COPY.geospatialModeOnTitle}
            onClick={() => requestOpen?.()}
            disabled={!canOpenPanel}
            showTooltip
          >
            <Map className="w-4 h-4 LaunchButton__icon" aria-hidden="true" strokeWidth={1.5} />
          </IconButton>
        </section>
      ) : null}
    </section>
  )
}
