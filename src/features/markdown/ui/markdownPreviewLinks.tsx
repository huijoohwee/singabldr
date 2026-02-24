import React from 'react'
import { buildCodebaseAssetUrlForRelPath, buildFsUrlForRelPath } from '@/features/panels/hooks/markdownPipelineActions'
import { normalizeGitHubBlobLikeUrl, applyMediaProxySrc as applyMediaProxySrcCore } from '@/lib/url'
import { uiPrimaryLinkClassName } from '@/features/graph-data-table/ui/GraphDataTableToolbarStyles'
import { coerceCodebaseRelPath } from '@/lib/codebase/relPath'

const SANITIZED_SRCDOC_CACHE = new Map<string, string>()
const SANITIZED_SRCDOC_CACHE_MAX = 32

const hash32 = (s: string): string => {
  const str = String(s || '')
  let h = 2166136261
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0).toString(16)
}

const sanitizeSrcDocCached = (srcDoc: string): string => {
  const clipped = srcDoc.length > 50_000 ? srcDoc.slice(0, 50_000) : srcDoc
  const key = `${clipped.length}:${hash32(clipped)}`
  const cached = SANITIZED_SRCDOC_CACHE.get(key)
  if (cached) return cached
  const sanitized = (() => {
    try {
      const parser = new DOMParser()
      const d = parser.parseFromString(String(clipped || ''), 'text/html')
      const root = d.documentElement
      const all = root ? root.querySelectorAll('*') : []
      for (const node of Array.from(all)) {
        const tagName = node.tagName.toLowerCase()
        if (tagName === 'script') {
          node.remove()
          continue
        }
        for (const name of node.getAttributeNames()) {
          if (name.toLowerCase().startsWith('on')) node.removeAttribute(name)
        }
      }
      const out = d.documentElement?.outerHTML || clipped
      return out.length > 50_000 ? out.slice(0, 50_000) : out
    } catch {
      return clipped
    }
  })()
  SANITIZED_SRCDOC_CACHE.set(key, sanitized)
  if (SANITIZED_SRCDOC_CACHE.size > SANITIZED_SRCDOC_CACHE_MAX) {
    const oldest = SANITIZED_SRCDOC_CACHE.keys().next().value as string | undefined
    if (oldest) SANITIZED_SRCDOC_CACHE.delete(oldest)
  }
  return sanitized
}

export const buildAnchorAttrs = (
  href: string,
): { target?: string; rel?: string; className: string } => {
  const isHash = String(href || '').startsWith('#')
  return {
    target: isHash ? undefined : '_blank',
    rel: isHash ? undefined : 'noreferrer',
    className: `${uiPrimaryLinkClassName} break-words`,
  }
}

const normalizeRelPath = (raw: string): string => {
  const input = String(raw || '').replace(/\\/g, '/')
  const parts = input.split('/').filter(Boolean)
  const out: string[] = []
  for (const part of parts) {
    if (part === '.') continue
    if (part === '..') {
      out.pop()
      continue
    }
    out.push(part)
  }
  return out.join('/')
}

const joinRelPaths = (baseDir: string, rel: string): string => {
  const a = String(baseDir || '').replace(/\\/g, '/').replace(/\/+$/, '')
  const b = String(rel || '').replace(/\\/g, '/')
  const combined = a ? `${a}/${b}` : b
  return normalizeRelPath(combined)
}

const SAFE_RELATIVE_PATH_RE = /^[a-zA-Z0-9._-]+(\/[a-zA-Z0-9._-]+)*(\.[a-zA-Z0-9]+)?([?#].*)?$/

export const isAbsoluteWebUrl = (href: string): boolean =>
  /^https?:\/\//i.test(href) || /^mailto:/i.test(href)

export const isSafeHref = (href: string): boolean => {
  const trimmed = String(href || '').trim()
  if (!trimmed) return false
  if (trimmed.startsWith('#')) return true
  if (/^data:image\/(png|jpe?g|gif|webp);base64,/i.test(trimmed)) return true
  if (/^data:image\/svg\+xml;base64,/i.test(trimmed)) return true
  if (trimmed.startsWith('/')) return true
  if (trimmed.startsWith('./') || trimmed.startsWith('../')) return true
  if (isAbsoluteWebUrl(trimmed)) return true
  return SAFE_RELATIVE_PATH_RE.test(trimmed)
}

export const isSafeMediaSrc = (href: string): boolean => {
  const trimmed = String(href || '').trim()
  if (!trimmed) return false
  if (/^data:image\/(png|jpe?g|gif|webp);base64,/i.test(trimmed)) return true
  if (/^data:image\/svg\+xml;base64,/i.test(trimmed)) return true
  if (/^(javascript|data):/i.test(trimmed)) return false
  if (trimmed.startsWith('#')) return false
  if (/^mailto:/i.test(trimmed)) return false
  if (trimmed.startsWith('/')) return true
  if (trimmed.startsWith('./') || trimmed.startsWith('../')) return true
  if (isAbsoluteWebUrl(trimmed)) return true
  return SAFE_RELATIVE_PATH_RE.test(trimmed)
}

export const applyMediaProxySrc = (src: string): string => applyMediaProxySrcCore(src)

export const resolveHref = (href: string, activeDocumentPath: string): string => {
  const raw = String(href || '').trim()
  if (!raw) return ''
  if (raw.startsWith('#')) return raw
  if (raw.startsWith('/__') || raw.startsWith('/@')) return raw
  if (isAbsoluteWebUrl(raw)) {
    const normalizedAbs = normalizeGitHubBlobLikeUrl(raw) ?? raw
    return normalizedAbs
  }
  const baseRaw = String(activeDocumentPath || '').split('#')[0].trim()
  const basePath = isAbsoluteWebUrl(baseRaw) ? baseRaw : coerceCodebaseRelPath(baseRaw) || baseRaw
  if (basePath && isAbsoluteWebUrl(basePath)) {
    try {
      const resolved = new URL(raw, basePath).toString()
      const normalized = normalizeGitHubBlobLikeUrl(resolved) ?? resolved
      return normalized
    } catch {
      return raw
    }
  }
  const baseDir = basePath.replace(/\\/g, '/').split('/').slice(0, -1).join('/')
  const asRel = raw.startsWith('/') ? raw.replace(/^\/+/, '') : joinRelPaths(baseDir, raw)
  const codebaseUrl = buildCodebaseAssetUrlForRelPath(asRel)
  const fsUrl = buildFsUrlForRelPath(asRel)
  return codebaseUrl || fsUrl || raw
}

export const getYouTubeId = (href: string): string | null => {
  try {
    const url = new URL(href)
    if (url.hostname === 'youtu.be') {
      const id = url.pathname.replace(/^\/+/, '').trim()
      return id || null
    }
    if (url.hostname.endsWith('youtube.com')) {
      const id = url.searchParams.get('v') || ''
      return id.trim() || null
    }
  } catch {
    return null
  }
  return null
}

export const getVimeoId = (href: string): string | null => {
  try {
    const url = new URL(href)
    if (!url.hostname.endsWith('vimeo.com')) return null
    const parts = url.pathname.split('/').filter(Boolean)
    const last = parts[parts.length - 1] || ''
    return /^\d+$/.test(last) ? last : null
  } catch {
    return null
  }
}

export const isVideoUrl = (href: string): boolean =>
  /\.(mp4|webm|ogg)(\?|#|$)/i.test(href)

export const looksLikeSingleTagBlock = (html: string, tag: 'iframe' | 'video' | 'img'): boolean => {
  const raw = String(html || '').trim()
  if (!raw) return false
  if (tag === 'img') return new RegExp(`^<${tag}\\b[^>]*\\/?>$`, 'i').test(raw)
  return new RegExp(`^<${tag}\\b[\\s\\S]*>(?:[\\s\\S]*<\\/${tag}>\\s*)?$`, 'i').test(raw)
}

export const extractAttr = (html: string, attr: string): string => {
  const re = new RegExp(`${attr}\\s*=\\s*(?:"([^"]+)"|'([^']+)'|([^\\s>]+))`, 'i')
  const m = String(html || '').match(re)
  return String(m?.[1] ?? m?.[2] ?? m?.[3] ?? '').trim()
}

export const parseHtmlNumberAttr = (raw: string): number | null => {
  const s = String(raw || '').trim()
  if (!s) return null
  const n = Number.parseFloat(s)
  if (!Number.isFinite(n) || n <= 0) return null
  return n
}

const sanitizeHtmlClassName = (raw: string): string => {
  const value = String(raw || '').trim()
  if (!value) return ''
  const safe = value.replace(/[^]a-zA-Z0-9 _:[/[\].%-]/g, ' ').replace(/\s+/g, ' ').trim()
  return safe
}

const SAFE_HTML_ID_RE = /^[A-Za-z0-9^][A-Za-z0-9^:._-]*$/

const sanitizeHtmlId = (raw: string): string => {
  const value = String(raw || '').trim()
  if (!value) return ''
  const clipped = value.length > 256 ? value.slice(0, 256) : value
  if (!SAFE_HTML_ID_RE.test(clipped)) return ''
  return clipped
}

export const renderSafeHtmlBlock = (
  html: string,
  opts: {
    activeDocumentPath: string
    uiPanelTextFontClass: string
    uiPanelMonospaceTextClass: string
    markdownPresentationMode: boolean
    renderNodeText: (text: string, key: React.Key) => React.ReactNode
    fragmentOptions?: {
      enabled: boolean
      currentStep: number
      classNames: string[]
      tags: string[]
    } | null
  },
): React.ReactNode | null => {
  if (typeof window === 'undefined') return null
  if (typeof DOMParser === 'undefined') return null
  const raw = String(html || '').trim()
  if (!raw) return null
  if (!raw.includes('<')) return null
  try {
    const parser = new DOMParser()
    const doc = parser.parseFromString(`<body>${raw}</body>`, 'text/html')
    const root = doc.body

    const fragmentOpts = opts.fragmentOptions
    const fragmentEnabled = !!fragmentOpts && !!fragmentOpts.enabled
    const fragmentClassNames = fragmentOpts?.classNames || []
    const fragmentTags = fragmentOpts?.tags || []
    let fragmentIndex = 0

    const renderNode = (node: ChildNode, key: React.Key): React.ReactNode => {
      if (node.nodeType === Node.TEXT_NODE) {
        return opts.renderNodeText(node.textContent || '', key)
      }
      if (node.nodeType !== Node.ELEMENT_NODE) {
        return <React.Fragment key={key}>{''}</React.Fragment>
      }
      const el = node as Element
      const tag = el.tagName.toLowerCase()
      const children = Array.from(el.childNodes).map((n, i) => renderNode(n, `${key}-${i}`))

      let isFragmentTag = false
      let isFragmentClass = false
      let shouldUnwrapAfterFragmentGate = false
      if (fragmentEnabled) {
        const tagMatch = tag !== 'v-clicks' && fragmentTags.some(name => name.toLowerCase() === tag)
        const classMatch =
          fragmentClassNames.length > 0 && (el.classList?.length || 0) > 0
            ? fragmentClassNames.some(name => el.classList.contains(name))
            : false
        isFragmentTag = tagMatch
        isFragmentClass = classMatch
      }

      if (fragmentEnabled && (isFragmentTag || isFragmentClass)) {
        const explicitIndexAttr =
          el.getAttribute('data-fragment-index') ||
          (tag === 'v-click' ? el.getAttribute('at') : null)
        let idx: number
        if (explicitIndexAttr != null && explicitIndexAttr.trim()) {
          const parsed = Number.parseInt(explicitIndexAttr.trim(), 10)
          idx = Number.isFinite(parsed) && parsed > 0 ? parsed : 0
        } else {
          fragmentIndex += 1
          idx = fragmentIndex
        }
        const current = Number.isFinite(fragmentOpts?.currentStep)
          ? Math.max(0, fragmentOpts?.currentStep || 0)
          : 0
        if (idx <= 0 || current < idx) {
          return <React.Fragment key={key}>{''}</React.Fragment>
        }
        if (isFragmentTag) shouldUnwrapAfterFragmentGate = true
      }

      if (tag === 'v-click') {
        return <React.Fragment key={key}>{children}</React.Fragment>
      }

      if (tag === 'v-mark') {
        const type = String(el.getAttribute('type') || '').trim().toLowerCase()
        const color = String(el.getAttribute('color') || '').trim().toLowerCase()
        const cls: string[] = []
        if (type === 'circle') cls.push('inline-block border border-current rounded-full px-1')
        if (type === 'underline') cls.push('underline decoration-2 underline-offset-2')
        if (type === 'strike-through') cls.push('line-through')
        if (color === 'red') cls.push('bg-red-200 text-red-900 px-1 rounded-sm')
        if (color === 'yellow') cls.push('bg-yellow-200 text-yellow-900 px-1 rounded-sm')
        if (cls.length) {
          return (
            <span key={key} className={cls.join(' ')}>
              {children}
            </span>
          )
        }
        return <span key={key}>{children}</span>
      }

      if (tag === 'v-clicks') {
        const rawText = String(el.textContent || '')
        const lines = rawText.split(/\r?\n/)
        const items: string[] = []
        let ordered = false
        for (const line of lines) {
          const mUn = line.match(/^\s*[-*+]\s+(.*)$/)
          if (mUn) {
            items.push(mUn[1] || '')
            continue
          }
          const mOrd = line.match(/^\s*(\d+)\.\s+(.*)$/)
          if (mOrd) {
            ordered = true
            items.push(mOrd[2] || '')
            continue
          }
        }
        if (!items.length) {
          return <React.Fragment key={key}>{children}</React.Fragment>
        }
        const current = Number.isFinite(fragmentOpts?.currentStep) ? Math.max(0, fragmentOpts?.currentStep || 0) : 0
        const explicitAt = el.getAttribute('at')
        const explicitStart = explicitAt && explicitAt.trim() ? Number.parseInt(explicitAt.trim(), 10) : NaN
        const startIndex =
          fragmentEnabled && Number.isFinite(explicitStart) && explicitStart > 0
            ? explicitStart
            : fragmentEnabled
              ? fragmentIndex + 1
              : 1
        if (fragmentEnabled) {
          const nextEnd = startIndex + items.length - 1
          fragmentIndex = Math.max(fragmentIndex, nextEnd)
        }
        const visibleCount = fragmentEnabled
          ? Math.max(0, Math.min(items.length, current - startIndex + 1))
          : items.length
        const ListTag = (ordered ? 'ol' : 'ul') as 'ol' | 'ul'
        const listClass = ordered ? 'list-decimal' : 'list-disc'
        return (
          <section key={key} className={['mt-2 mb-2', opts.uiPanelTextFontClass].filter(Boolean).join(' ')}>
            <ListTag className={[listClass, 'pl-5'].join(' ')}>
              {items.slice(0, visibleCount).map((text, idx) => (
                <li key={idx}>{text}</li>
              ))}
            </ListTag>
          </section>
        )
      }

      if (tag === 'a') {
        const hrefRaw = el.getAttribute('href') || ''
        if (hrefRaw && isSafeHref(hrefRaw)) {
          const href = resolveHref(hrefRaw, opts.activeDocumentPath)
          const anchor = buildAnchorAttrs(href)
          return (
            <a
              key={key}
              href={href || undefined}
              target={anchor.target}
              rel={anchor.rel}
              className={anchor.className}
            >
              {children}
            </a>
          )
        }
        const id = sanitizeHtmlId(el.getAttribute('id') || '')
        if (!id) return <React.Fragment key={key}>{children}</React.Fragment>
        return (
          <a
            key={key}
            id={id}
            className="block h-0 scroll-mt-16"
            aria-hidden={children.length ? undefined : true}
          >
            {children}
          </a>
        )
      }

      if (tag === 'img') {
        const srcRaw = el.getAttribute('src') || ''
        if (!srcRaw || !isSafeHref(srcRaw) || !isSafeMediaSrc(srcRaw)) return <React.Fragment key={key}>{''}</React.Fragment>
        const resolved = resolveHref(srcRaw, opts.activeDocumentPath)
        const src = applyMediaProxySrc(resolved)
        const alt = el.getAttribute('alt') || ''
        const width = parseHtmlNumberAttr(el.getAttribute('width') || '')
        const height = parseHtmlNumberAttr(el.getAttribute('height') || '')
        const style: React.CSSProperties = {}
        if (width) {
          style.width = `${Math.round(width)}px`
          style.maxWidth = '100%'
        }
        if (height) style.height = `${Math.round(height)}px`
        return (
          <img
            key={key}
            src={src || undefined}
            alt={alt}
            loading="lazy"
            decoding="async"
            style={Object.keys(style).length ? style : undefined}
            className="inline-block max-w-full h-auto rounded border border-gray-200"
          />
        )
      }

      if (tag === 'picture') {
        const img = el.querySelector('img') as HTMLImageElement | null
        if (!img) return <React.Fragment key={key}>{children}</React.Fragment>
        const srcRaw = img.getAttribute('src') || ''
        if (!srcRaw || !isSafeHref(srcRaw) || !isSafeMediaSrc(srcRaw)) return <React.Fragment key={key}>{''}</React.Fragment>
        const resolved = resolveHref(srcRaw, opts.activeDocumentPath)
        const src = applyMediaProxySrc(resolved)
        const alt = img.getAttribute('alt') || ''
        const width = parseHtmlNumberAttr(img.getAttribute('width') || '')
        const height = parseHtmlNumberAttr(img.getAttribute('height') || '')
        const style: React.CSSProperties = {}
        if (width) {
          style.width = `${Math.round(width)}px`
          style.maxWidth = '100%'
        }
        if (height) style.height = `${Math.round(height)}px`
        return (
          <img
            key={key}
            src={src || undefined}
            alt={alt}
            loading="lazy"
            decoding="async"
            style={Object.keys(style).length ? style : undefined}
            className="inline-block max-w-full h-auto rounded border border-gray-200"
          />
        )
      }

      if (tag === 'figure') {
        const safeClass = sanitizeHtmlClassName(el.getAttribute('class') || '')
        return <figure key={key} className={safeClass || undefined}>{children}</figure>
      }

      if (tag === 'figcaption') {
        const safeClass = sanitizeHtmlClassName(el.getAttribute('class') || '')
        return <figcaption key={key} className={safeClass || undefined}>{children}</figcaption>
      }

      if (tag === 'video') {
        const srcRaw = el.getAttribute('src') || ''
        const srcCandidate = srcRaw || (el.querySelector('source')?.getAttribute('src') || '')
        if (!srcCandidate || !isSafeHref(srcCandidate) || !isSafeMediaSrc(srcCandidate)) return <React.Fragment key={key}>{''}</React.Fragment>
        const resolved = resolveHref(srcCandidate, opts.activeDocumentPath)
        const src = applyMediaProxySrc(resolved)
        return (
          <video key={key} controls className="w-full max-w-2xl rounded border border-gray-200" src={src} />
        )
      }

      if (tag === 'audio') {
        const srcRaw = el.getAttribute('src') || ''
        const srcCandidate = srcRaw || (el.querySelector('source')?.getAttribute('src') || '')
        if (!srcCandidate || !isSafeHref(srcCandidate) || !isSafeMediaSrc(srcCandidate)) return <React.Fragment key={key}>{''}</React.Fragment>
        const resolved = resolveHref(srcCandidate, opts.activeDocumentPath)
        const src = applyMediaProxySrc(resolved)
        return (
          <audio key={key} controls className="w-full max-w-2xl" src={src} />
        )
      }

      if (tag === 'details') {
        const open = el.hasAttribute('open')
        const className = sanitizeHtmlClassName(el.getAttribute('class') || '')
        return (
          <details key={key} open={open || undefined} className={className || undefined}>
            {children}
          </details>
        )
      }

      if (tag === 'summary') {
        const className = sanitizeHtmlClassName(el.getAttribute('class') || '')
        return (
          <summary key={key} className={className || undefined}>
            {children}
          </summary>
        )
      }

      if (tag === 'iframe') {
        const srcRaw = el.getAttribute('src') || ''
        if (srcRaw && isSafeHref(srcRaw) && isSafeMediaSrc(srcRaw)) {
          const src = resolveHref(srcRaw, opts.activeDocumentPath)
          return (
            <section key={key} className={opts.markdownPresentationMode ? 'aspect-video w-full' : 'aspect-video w-full max-w-xl'}>
              <iframe
                src={src}
                title={el.getAttribute('title') || 'Embedded content'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                sandbox="allow-scripts allow-same-origin allow-presentation"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full rounded border border-gray-200"
              />
            </section>
          )
        }

        const srcDocRaw = el.getAttribute('srcdoc') || ''
        const srcDoc = String(srcDocRaw || '').trim()
        if (!srcDoc) return <React.Fragment key={key}>{''}</React.Fragment>

        const sanitizedSrcDoc = sanitizeSrcDocCached(srcDoc)

        const heightClass = opts.markdownPresentationMode ? 'h-[220px]' : 'h-[140px]'
        return (
          <section key={key} className={`w-full ${heightClass}`}>
            <iframe
              title={el.getAttribute('title') || 'Embedded content'}
              sandbox=""
              referrerPolicy="no-referrer"
              srcDoc={sanitizedSrcDoc}
              className="w-full h-full rounded border border-gray-200"
            />
          </section>
        )
      }

      if (
        tag === 'svg' ||
        tag === 'g' ||
        tag === 'path' ||
        tag === 'circle' ||
        tag === 'rect' ||
        tag === 'line' ||
        tag === 'polyline' ||
        tag === 'polygon' ||
        tag === 'defs' ||
        tag === 'lineargradient' ||
        tag === 'radialgradient' ||
        tag === 'stop' ||
        tag === 'clippath' ||
        tag === 'mask' ||
        tag === 'symbol' ||
        tag === 'use' ||
        tag === 'title' ||
        tag === 'desc' ||
        tag === 'text'
      ) {
        const allowed = new Set([
          'xmlns',
          'xmlns:xlink',
          'viewbox',
          'width',
          'height',
          'preserveaspectratio',
          'fill',
          'fill-rule',
          'stroke',
          'stroke-width',
          'stroke-linecap',
          'stroke-linejoin',
          'stroke-miterlimit',
          'stroke-dasharray',
          'stroke-dashoffset',
          'opacity',
          'd',
          'points',
          'x',
          'y',
          'x1',
          'y1',
          'x2',
          'y2',
          'cx',
          'cy',
          'r',
          'rx',
          'ry',
          'transform',
          'role',
          'aria-hidden',
          'focusable',
          'href',
          'xlink:href',
          'id',
          'class',
        ])
        const attrToProp = (name: string): string => {
          const n = name.toLowerCase()
          if (n === 'viewbox') return 'viewBox'
          if (n === 'preserveaspectratio') return 'preserveAspectRatio'
          if (n === 'aria-hidden') return 'aria-hidden'
          if (n === 'xmlns:xlink') return 'xmlnsXlink'
          if (n === 'xlink:href') return 'xlinkHref'
          return n.replace(/-([a-z])/g, (_m, c: string) => c.toUpperCase())
        }
        const props: Record<string, unknown> = { key }
        for (const name of el.getAttributeNames()) {
          const rawName = String(name || '')
          const low = rawName.toLowerCase()
          if (!allowed.has(low)) continue
          if (low.startsWith('on')) continue
          if (low === 'style') continue
          if (low === 'id') {
            const v = sanitizeHtmlId(el.getAttribute(rawName) || '')
            if (v) props.id = v
            continue
          }
          if (low === 'class') {
            const v = sanitizeHtmlClassName(el.getAttribute(rawName) || '')
            if (v) props.className = v
            continue
          }
          if (low === 'href' || low === 'xlink:href') {
            const v = String(el.getAttribute(rawName) || '').trim()
            if (v.startsWith('#')) {
              props[attrToProp(rawName)] = v
            }
            continue
          }
          const v = el.getAttribute(rawName)
          if (v == null) continue
          props[attrToProp(rawName)] = v
        }
        const SvgTag = tag as keyof JSX.IntrinsicElements
        return React.createElement(SvgTag, props, children)
      }

      if (tag === 'p') {
        const align = (el.getAttribute('align') || '').toLowerCase()
        const cls = ['mt-2 mb-2', opts.uiPanelTextFontClass]
        if (align === 'center') cls.push('text-center')
        const safeClass = sanitizeHtmlClassName(el.getAttribute('class') || '')
        if (safeClass) cls.push(safeClass)
        return (
          <p key={key} className={cls.join(' ')}>
            {children}
          </p>
        )
      }

      if (tag === 'center') {
        return (
          <section key={key} className="text-center">
            {children}
          </section>
        )
      }

      if (tag === 'section') {
        const safeClass = sanitizeHtmlClassName(el.getAttribute('class') || '')
        return <section key={key} className={safeClass || undefined}>{children}</section>
      }

      if (tag === 'main') {
        const safeClass = sanitizeHtmlClassName(el.getAttribute('class') || '')
        return <main key={key} className={safeClass || undefined}>{children}</main>
      }

      if (tag === 'button') {
        const safeClass = sanitizeHtmlClassName(el.getAttribute('class') || '')
        return (
          <button key={key} type="button" className={safeClass || undefined}>
            {children}
          </button>
        )
      }

      if (tag === 'div') {
        const align = (el.getAttribute('align') || '').toLowerCase()
        const cls = [opts.uiPanelTextFontClass]
        if (align === 'center') cls.push('text-center')
        const safeClass = sanitizeHtmlClassName(el.getAttribute('class') || '')
        if (safeClass) cls.push(safeClass)
        const className = cls.filter(Boolean).join(' ')
        return <section key={key} className={className || undefined}>{children}</section>
      }
      if (tag === 'table') {
        const safeClass = sanitizeHtmlClassName(el.getAttribute('class') || '')
        const table = (
          <table
            key={`${key}-table`}
            className={['min-w-full text-sm', safeClass].filter(Boolean).join(' ') || undefined}
          >
            {children}
          </table>
        )
        return (
          <section
            key={key}
            className="mt-4 mb-4 overflow-auto max-h-[80vh] rounded-lg border border-gray-200 shadow-sm"
          >
            {table}
          </section>
        )
      }
      if (tag === 'thead') {
        return <thead key={key} className="bg-gray-50 text-gray-900">{children}</thead>
      }
      if (tag === 'tbody') {
        return <tbody key={key} className="text-gray-900">{children}</tbody>
      }
      if (tag === 'tfoot') {
        return <tfoot key={key} className="bg-gray-50 text-gray-900">{children}</tfoot>
      }
      if (tag === 'tr') {
        return <tr key={key} className="odd:bg-white even:bg-gray-50 hover:bg-amber-50 transition-colors">{children}</tr>
      }
      if (tag === 'th' || tag === 'td') {
        const colSpanRaw = el.getAttribute('colspan') || ''
        const rowSpanRaw = el.getAttribute('rowspan') || ''
        const colSpanN = colSpanRaw ? Number(colSpanRaw) : NaN
        const rowSpanN = rowSpanRaw ? Number(rowSpanRaw) : NaN
        const colSpan = Number.isFinite(colSpanN) && colSpanN > 1 ? Math.floor(colSpanN) : undefined
        const rowSpan = Number.isFinite(rowSpanN) && rowSpanN > 1 ? Math.floor(rowSpanN) : undefined
        const base = tag === 'th' ? 'px-4 py-2 text-left font-semibold border-b border-gray-200 align-top' : 'px-4 py-2 border-b border-gray-200 align-top'
        const Cell = tag as 'th' | 'td'
        return (
          <Cell key={key} colSpan={colSpan} rowSpan={rowSpan} className={base}>
            {children}
          </Cell>
        )
      }
      if (tag === 'caption') {
        return <caption key={key} className="text-sm text-gray-600 p-2">{children}</caption>
      }
      if (tag === 'colgroup') {
        return <colgroup key={key}>{children}</colgroup>
      }
      if (tag === 'col') {
        return <col key={key} />
      }
      if (tag === 'br') {
        return <br key={key} />
      }
      if (tag === 'abbr') {
        const title = el.getAttribute('title') || ''
        const text = el.textContent || ''
        return (
          <abbr
            key={key}
            title={title || undefined}
            className="bg-yellow-100 border-b border-dotted border-yellow-400 cursor-help px-0.5 rounded-sm"
          >
            {text}
          </abbr>
        )
      }
      if (tag === 'span') {
        const safeClass = sanitizeHtmlClassName(el.getAttribute('class') || '')
        return <span key={key} className={safeClass || undefined}>{children}</span>
      }

      if (shouldUnwrapAfterFragmentGate) {
        return <React.Fragment key={key}>{children}</React.Fragment>
      }

      return <React.Fragment key={key}>{el.textContent || ''}</React.Fragment>
    }

    return (
      <section className="space-y-1">
        {Array.from(root.childNodes).map((n, i) => renderNode(n, i))}
      </section>
    )
  } catch {
    return null
  }
}

export const buildMarkdownPreviewMediaKey = (kind: string, startLine: number, idHint: string): string => {
  const k = String(kind || 'media').trim() || 'media'
  const line = Number.isFinite(startLine) && startLine > 0 ? Math.floor(startLine) : 0
  const rawId = String(idHint || '').trim()
  const shortened = rawId.length > 96 ? rawId.slice(0, 96) : rawId
  const normalizedId = shortened.replace(/\s+/g, ' ')
  return `${k}:${line}:${normalizedId}`
}
