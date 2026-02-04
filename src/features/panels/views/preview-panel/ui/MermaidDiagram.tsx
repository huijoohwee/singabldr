import React from 'react'
import type { MermaidInitConfig } from '@/features/panels/views/preview-panel/ui/mermaidConfig'
import { LS_KEYS } from '@/lib/config'
import PreviewOverlay from '@/features/panels/views/preview-panel/ui/PreviewOverlay'
import ZoomPanViewport from '@/features/panels/views/preview-panel/ui/ZoomPanViewport'
import { MAIN_PANEL_OPEN_EVENT } from '@/features/panels/utils/useMainPanelRect'
import { useGraphStore } from '@/hooks/useGraphStore'
import { ErrorFeedback } from '@/components/ui/ErrorFeedback'

type MermaidRenderResult = {
  svg: string
  bindFunctions?: (element: Element) => void
}

type MermaidApi = {
  initialize: (config: Record<string, unknown>) => void
  render: (id: string, code: string) => Promise<MermaidRenderResult>
  registerLayoutLoaders?: (loaders: unknown) => void
}

const isMermaidApi = (val: unknown): val is MermaidApi => {
  if (!val || typeof val !== 'object') return false
  const v = val as Record<string, unknown>
  return typeof v.initialize === 'function' && typeof v.render === 'function'
}

const getTestMermaidApi = (): MermaidApi | null => {
  const anyGlobal = globalThis as unknown as { __KG_TEST_MERMAID_API__?: unknown }
  const candidate = anyGlobal.__KG_TEST_MERMAID_API__
  return isMermaidApi(candidate) ? candidate : null
}


let mermaidModulePromise: Promise<typeof import('mermaid')> | null = null
let lastMermaidInitKey = ''
let elkLayoutRegistered = false
let elkLayoutsPromise: Promise<unknown> | null = null

const ensureElkLayoutRegistered = async (mermaid: MermaidApi): Promise<void> => {
  if (elkLayoutRegistered) return
  if (typeof mermaid.registerLayoutLoaders !== 'function') {
    elkLayoutRegistered = true
    return
  }
  try {
    if (!elkLayoutsPromise) elkLayoutsPromise = import('@mermaid-js/layout-elk').then(m => (m as any).default ?? m)
    const loaders = await elkLayoutsPromise
    mermaid.registerLayoutLoaders(loaders)
  } catch {
    void 0
  } finally {
    elkLayoutRegistered = true
  }
}

const loadMermaidModule = async (): Promise<MermaidApi> => {
  const stub = getTestMermaidApi()
  if (stub) return stub
  if (!mermaidModulePromise) mermaidModulePromise = import('mermaid')
  const mod = await mermaidModulePromise
  const candidate: unknown = (mod as unknown as { default?: unknown }).default ?? mod
  if (!isMermaidApi(candidate)) {
    throw new Error('Mermaid module did not match expected API')
  }
  return candidate
}

const initMermaid = async (config: MermaidInitConfig): Promise<MermaidApi> => {
  const mermaid = await loadMermaidModule()
  await ensureElkLayoutRegistered(mermaid)
  const key = JSON.stringify(config || {})
  if (key !== lastMermaidInitKey) {
    try {
      mermaid.initialize({ startOnLoad: false, ...config })
      lastMermaidInitKey = key
    } catch {
      lastMermaidInitKey = key
    }
  }
  return mermaid
}

const sanitizeMermaidSvg = (raw: string): string => {
  const input = String(raw || '').trim()
  if (!input) return ''
  try {
    const doc = new window.DOMParser().parseFromString(input, 'image/svg+xml')
    const root = doc.documentElement
    if (!root || root.nodeName.toLowerCase() !== 'svg') return input

    const all = root.querySelectorAll('*')
    for (const el of Array.from(all)) {
      const tag = el.tagName.toLowerCase()
      if (tag === 'script') {
        el.remove()
        continue
      }
      const names = el.getAttributeNames()
      for (const name of names) {
        if (name.toLowerCase().startsWith('on')) {
          el.removeAttribute(name)
        }
      }
      if (tag === 'a') {
        const href = String(el.getAttribute('href') || el.getAttribute('xlink:href') || '').trim()
        if (href && href.startsWith('#')) continue
        el.removeAttribute('href')
        el.removeAttribute('xlink:href')
        el.removeAttribute('target')
        el.removeAttribute('rel')
      }
    }

    return new window.XMLSerializer().serializeToString(root)
  } catch {
    return input
  }
}

const buildMermaidConfig = (opts: {
  rootThemeMode: 'light' | 'dark'
  frontmatterConfig: MermaidInitConfig | null
}): MermaidInitConfig => {
  const themeFromUi = opts.rootThemeMode === 'dark' ? 'dark' : 'default'
  const fmRaw = opts.frontmatterConfig || {}
  const fm = { ...fmRaw } as Record<string, unknown>
  if ('securityLevel' in fm) delete fm.securityLevel
  const themeVariables =
    fm && typeof fm.themeVariables === 'object' && fm.themeVariables != null && !Array.isArray(fm.themeVariables)
      ? (fm.themeVariables as Record<string, unknown>)
      : null
  const requestedTheme = typeof fm.theme === 'string' ? (fm.theme as string) : ''
  const theme = themeVariables ? 'base' : (requestedTheme || themeFromUi)
  const mergedThemeVariables = themeVariables
    ? { darkMode: opts.rootThemeMode === 'dark', ...themeVariables }
    : { darkMode: opts.rootThemeMode === 'dark' }
  return {
    securityLevel: 'loose',
    theme,
    ...(Object.keys(fm).length ? fm : {}),
    ...(themeVariables ? { themeVariables: mergedThemeVariables } : {}),
  }
}

export function MermaidDiagram({
  code,
  highlightClass,
  frontmatterConfig,
  rootThemeMode,
  overlayScope = 'viewport',
  overlayPortalTarget,
  variant = 'default',
  enablePanZoom = false,
}: {
  code: string
  highlightClass: string
  frontmatterConfig: MermaidInitConfig | null
  rootThemeMode: 'light' | 'dark'
  overlayScope?: 'viewport' | 'container'
  overlayPortalTarget?: HTMLElement | null
  variant?: 'default' | 'codeblock'
  enablePanZoom?: boolean
}) {
  const containerRef = React.useRef<HTMLElement | null>(null)
  const id = React.useId().replace(/[^a-zA-Z0-9_-]/g, '_')
  const [error, setError] = React.useState<string | null>(null)
  const [svg, setSvg] = React.useState('')
  const [isFullscreenOpen, setIsFullscreenOpen] = React.useState(false)
  const setMermaidFocus = useGraphStore(s => s.setMarkdownPreviewMermaidFocus)
  const dragRef = React.useRef<{ x: number; y: number } | null>(null)
  const didDragRef = React.useRef(false)

  const config = React.useMemo(
    () => buildMermaidConfig({ rootThemeMode, frontmatterConfig }),
    [frontmatterConfig, rootThemeMode],
  )

  React.useEffect(() => {
    let cancelled = false
    const host = containerRef.current
    if (!host) return
    host.innerHTML = ''
    setError(null)
    setSvg('')
    const captureClick = (event: MouseEvent) => {
      try {
        const target = event.target as Element | null
        const anchor = target ? target.closest('a') : null
        if (!anchor) return
        const href = String(anchor.getAttribute('href') || anchor.getAttribute('xlink:href') || '').trim()
        if (!href) return
        if (href.startsWith('#') && typeof window !== 'undefined') {
          const rawId = href.slice(1)
          const id = (() => {
            try {
              return decodeURIComponent(rawId)
            } catch {
              return rawId
            }
          })()
          const nextHash = `#${encodeURIComponent(id)}`
          const shouldDispatchHashChange = String(window.location.hash || '') === nextHash
          event.preventDefault()
          event.stopPropagation()
          ;(event as unknown as { stopImmediatePropagation?: () => void }).stopImmediatePropagation?.()
          try {
            window.location.hash = nextHash
          } catch {
            void 0
          }
          if (shouldDispatchHashChange) {
            try {
              window.dispatchEvent(new Event('hashchange'))
            } catch {
              void 0
            }
          }
          return
        }
        event.preventDefault()
        event.stopPropagation()
        ;(event as unknown as { stopImmediatePropagation?: () => void }).stopImmediatePropagation?.()
      } catch {
        void 0
      }
    }
    host.addEventListener('click', captureClick, true)
    void (async () => {
      try {
        const trimmedCode = String(code || '').trim()
        if (!trimmedCode) {
          setError('Mermaid diagram code is empty')
          return
        }
        if (/^<\s*(svg|div|span)\b/i.test(trimmedCode)) {
          setError('Mermaid diagram code is not a Mermaid definition')
          return
        }
        const mermaid = await initMermaid(config)
        if (cancelled) return
        const out = await mermaid.render(`m_${id}`, trimmedCode)
        if (cancelled) return
        const nextSvg = sanitizeMermaidSvg(out.svg)
        host.innerHTML = nextSvg
        setSvg(nextSvg)
        if (typeof out.bindFunctions === 'function') {
          try {
            out.bindFunctions(host)
          } catch {
            void 0
          }
        }
      } catch (e) {
        if (cancelled) return
        const msg = e instanceof Error ? e.message : String(e)
        setError(msg || 'Mermaid render failed')
      }
    })()
    return () => {
      cancelled = true
      try {
        host.removeEventListener('click', captureClick, true)
      } catch {
        void 0
      }
    }
  }, [code, config, id])

  const getSvgSize = React.useCallback((raw: string): { w: number; h: number } => {
    try {
      const doc = new window.DOMParser().parseFromString(String(raw || ''), 'image/svg+xml')
      const el = doc.querySelector('svg')
      if (!el) return { w: 800, h: 600 }
      const vb = el.getAttribute('viewBox')
      if (vb) {
        const parts = vb.trim().split(/[\s,]+/g).map(x => Number.parseFloat(x))
        const w = parts.length === 4 ? parts[2] : NaN
        const h = parts.length === 4 ? parts[3] : NaN
        if (Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0) return { w, h }
      }
      const parseDim = (v: string | null): number => {
        if (!v) return NaN
        const n = Number.parseFloat(v)
        return Number.isFinite(n) ? n : NaN
      }
      const w = parseDim(el.getAttribute('width'))
      const h = parseDim(el.getAttribute('height'))
      if (Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0) return { w, h }
      return { w: 800, h: 600 }
    } catch {
      return { w: 800, h: 600 }
    }
  }, [])

  if (error) {
    return <ErrorFeedback error={error} code={code} className={highlightClass} />
  }

  const handleClick = (event: React.MouseEvent) => {
    try {
      const target = event.target as Element | null
      if (target) {
        const anchor = target.closest('a')
        const href = anchor?.getAttribute('href') || anchor?.getAttribute('xlink:href') || ''
        if (href.trim().startsWith('#')) {
          event.preventDefault()
          event.stopPropagation()
          return
        }
      }
    } catch {
      void 0
    }
  }

  const handleDoubleClick = (event: React.MouseEvent) => {
    if (didDragRef.current) {
      didDragRef.current = false
      return
    }
    try {
      const target = event.target as Element | null
      if (target) {
        const anchor = target.closest('a')
        const href = anchor?.getAttribute('href') || anchor?.getAttribute('xlink:href') || ''
        if (href.trim().startsWith('#')) {
          event.preventDefault()
          event.stopPropagation()
          return
        }
      }
    } catch {
      void 0
    }
    if (overlayScope === 'container') {
      if (!svg) return
      setIsFullscreenOpen(true)
      return
    }
    try {
      setMermaidFocus({
        code: String(code || ''),
        frontmatterConfig: frontmatterConfig,
      })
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

  const handlePointerDown = (event: React.PointerEvent) => {
    dragRef.current = { x: event.clientX, y: event.clientY }
    didDragRef.current = false
  }

  const handlePointerMove = (event: React.PointerEvent) => {
    const st = dragRef.current
    if (!st) return
    const dx = event.clientX - st.x
    const dy = event.clientY - st.y
    if (Math.abs(dx) + Math.abs(dy) >= 4) didDragRef.current = true
  }

  const handlePointerUp = () => {
    dragRef.current = null
  }

  return (
    <>
      <figure
        className={[
          variant === 'codeblock'
            ? 'm-0 p-0 rounded-none border-0 bg-transparent overflow-hidden w-full h-[320px]'
            : 'mt-3 mb-3 p-3 rounded border border-gray-200 bg-white overflow-auto',
          highlightClass,
        ].filter(Boolean).join(' ')}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="figure"
        aria-label="Mermaid diagram"
      >
        {enablePanZoom && variant === 'codeblock' ? (
          <ZoomPanViewport
            open={!!svg}
            storageKey={LS_KEYS.previewZoomPanMermaid}
            getContentSize={() => getSvgSize(svg)}
            fitOnOpen
            showControls={false}
            frameAspectRatio={null}
            framePaddingPx={0}
          >
            <section ref={containerRef} className="mermaid-container w-full h-full flex items-center justify-center" />
          </ZoomPanViewport>
        ) : (
          <section ref={containerRef} className="mermaid-container w-full h-full flex items-center justify-center" />
        )}
        <figcaption className="sr-only">Mermaid diagram visualization</figcaption>
      </figure>
      {overlayScope === 'container' && (
        <PreviewOverlay
          open={isFullscreenOpen && !!svg}
          onClose={() => setIsFullscreenOpen(false)}
          scope={overlayScope}
          portalTarget={overlayPortalTarget}
        >
          <ZoomPanViewport
            open={isFullscreenOpen && !!svg}
            storageKey={LS_KEYS.previewZoomPanMermaid}
            getContentSize={() => getSvgSize(svg)}
            fitOnOpen
          >
            <section
              onClick={event => {
                try {
                  const target = event.target as Element | null
                  const anchor = target ? target.closest('a') : null
                  const href = String(anchor?.getAttribute('href') || anchor?.getAttribute('xlink:href') || '').trim()
                  if (!href || !href.startsWith('#') || typeof window === 'undefined') return
                  const rawId = href.slice(1)
                  const id = (() => {
                    try {
                      return decodeURIComponent(rawId)
                    } catch {
                      return rawId
                    }
                  })()
                  const nextHash = `#${encodeURIComponent(id)}`
                  const shouldDispatchHashChange = String(window.location.hash || '') === nextHash
                  event.preventDefault()
                  event.stopPropagation()
                  setIsFullscreenOpen(false)
                  try {
                    window.location.hash = nextHash
                  } catch {
                    void 0
                  }
                  if (shouldDispatchHashChange) {
                    try {
                      window.dispatchEvent(new Event('hashchange'))
                    } catch {
                      void 0
                    }
                  }
                } catch {
                  void 0
                }
              }}
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          </ZoomPanViewport>
        </PreviewOverlay>
      )}
    </>
  )
}
