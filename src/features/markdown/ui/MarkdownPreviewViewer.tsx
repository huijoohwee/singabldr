import React from 'react'
import MarkdownTokenRenderer from '@/features/markdown/ui/MarkdownTokenRenderer'
import type { HighlightedLineRange, MarkdownGeoDatasetIntegration, RenderOpts } from './MarkdownRendererTypes'
import type { TokenWithLines } from './markdownPreviewLex'
import { MarkdownPanelLayout } from './MarkdownPanelLayout'
import {
  buildTocTree,
  getDefaultStickyHeadingTopPx,
  getMarkdownViewerWidthWrapperClassName,
} from './markdownSectionUtils'
import { slugify } from 'grph-shared/markdown/slugify'
import { MarkdownCodeBlock } from './MarkdownCodeBlock'
import { useGraphStore } from '@/hooks/useGraphStore'
import { UI_THEME_TOKENS } from '@/lib/ui/theme-tokens'
import { lsBool, lsSetBool, lsJson, lsSetJson } from '@/lib/persistence'
import { LS_KEYS } from '@/lib/config'
import { parseStringArray } from '@/lib/persistence.parsers'
import { computeMarkdownTocMove } from 'grph-shared/markdown/toc'
import { computeMarkdownTocReorder } from 'grph-shared/markdown/toc'

export type MarkdownPreviewViewerProps = {
  rootRef: (el: HTMLDivElement | null) => void
  tokens: TokenWithLines[]
  activeDocumentPath: string
  highlightedLineRange: HighlightedLineRange
  markdownWordWrap: boolean
  markdownTextHighlight: boolean
  selectionKind: 'node' | 'edge' | null
  uiPanelTextFontClass: string
  uiPanelMonospaceTextClass: string
  sidebarPosition?: 'left' | 'right'
  stickyHeadingTopClass?: string
  stickyHeadingTopPx?: number
  mermaidFrontmatterConfig: Record<string, unknown> | null
  rootThemeMode: 'light' | 'dark'
  previewOverlayScope: 'viewport' | 'container'
  previewOverlayPortalTarget: HTMLElement | null
  effectiveHighlightBackgroundColor: string | null
  effectiveHighlightUnderlineColor: string | null
  scrollClass: string
  frontmatterMermaidCode?: string
  frontmatterRawText?: string
  codeAnnotations?: Record<string, string> | null
  geoDatasetIntegration?: MarkdownGeoDatasetIntegration
  onScroll?: (event: React.UIEvent<HTMLDivElement>) => void
  onContextMenu: (event: React.MouseEvent<HTMLDivElement>) => void
  onClick: (event: React.MouseEvent<HTMLDivElement>) => void
  onMouseUp?: (event: React.MouseEvent<HTMLDivElement>) => void
  selectionToolbar?: React.ReactNode
  showSidebar?: boolean
  onToggleSidebar?: (show: boolean) => void
  collapsedIds?: Set<string>
  onToggleCollapse?: (id: string) => void
  onExpandAll?: () => void
  onCollapseAll?: () => void
  onTocSelect?: (id: string) => void
  onTocDoubleClick?: (id: string) => void
  onTocReorder?: (parentId: string | null, fromIndex: number, toIndex: number) => void
  onInsertLineAfter?: (afterLine: number) => void
  onReorderLineBlock?: (
    source: { startLine: number; endLine: number },
    target: { startLine: number; endLine: number },
    position: 'before' | 'after',
  ) => void
  onDoubleClick?: (event: React.MouseEvent<HTMLDivElement>) => void
  annotateDisplayMode?: 'inline' | 'beside' | 'render'
  flashLine?: number | null
  contentClassName?: string
  markdownViewerWidthMode?: 'standard' | 'wide'
  sourceFiles?: Array<{ id: string; name: string; active?: boolean }>
  onSourceFileSelect?: (id: string) => void
}

export function MarkdownPreviewViewer(props: MarkdownPreviewViewerProps) {
  const uiPanelKeyValueTextSizeClass = useGraphStore(s => s.uiPanelKeyValueTextSizeClass || 'text-xs')
  const {
    rootRef,
    tokens,
    activeDocumentPath,
    highlightedLineRange,
    markdownWordWrap,
    markdownTextHighlight,
    selectionKind,
    uiPanelTextFontClass,
    uiPanelMonospaceTextClass,
    sidebarPosition,
    stickyHeadingTopClass,
    stickyHeadingTopPx,
    mermaidFrontmatterConfig,
    rootThemeMode,
    previewOverlayScope,
    previewOverlayPortalTarget,
    effectiveHighlightBackgroundColor,
    effectiveHighlightUnderlineColor,
    scrollClass,
    onScroll,
    onContextMenu,
    onClick,
    onMouseUp,
    selectionToolbar,
    showSidebar,
    onToggleSidebar,
    collapsedIds,
    onToggleCollapse,
    onExpandAll,
    onCollapseAll,
    onTocSelect,
    onTocDoubleClick,
    onTocReorder,
    onInsertLineAfter,
    onReorderLineBlock,
    frontmatterMermaidCode,
    frontmatterRawText,
    onDoubleClick,
    codeAnnotations,
    geoDatasetIntegration,
    annotateDisplayMode,
    flashLine,
    contentClassName,
    markdownViewerWidthMode,
    sourceFiles,
    onSourceFileSelect,
  } = props

  const isRenderMode = annotateDisplayMode === 'render'
  const frontmatterModeEnabled = useGraphStore(s => s.frontmatterModeEnabled || false)

  const scrollRootRef = React.useRef<HTMLDivElement | null>(null)
  const handleScrollRootRef = React.useCallback(
    (el: HTMLDivElement | null) => {
      scrollRootRef.current = el
      rootRef(el)
    },
    [rootRef],
  )

  React.useEffect(() => {
    const tryScrollToHash = () => {
      const hash = typeof window !== 'undefined' ? String(window.location.hash || '') : ''
      if (!hash || !hash.startsWith('#')) return
      const id = (() => {
        const raw = hash.slice(1)
        try {
          return decodeURIComponent(raw)
        } catch {
          return raw
        }
      })()
      if (!id) return
      const el = document.getElementById(id)
      const root = scrollRootRef.current
      if (!el || !root) return
      if (!root.contains(el)) return
      try {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } catch {
        try {
          el.scrollIntoView()
        } catch {
          void 0
        }
      }
    }

    tryScrollToHash()

    const onHashChange = () => tryScrollToHash()
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [tokens])

  React.useEffect(() => {
    const root = scrollRootRef.current
    if (!root) return
    const hash = typeof window !== 'undefined' ? String(window.location.hash || '') : ''
    if (hash && hash.startsWith('#')) return
    try {
      root.scrollTop = 0
    } catch {
      void 0
    }
  }, [activeDocumentPath])

  const [localShowSidebar, setLocalShowSidebar] = React.useState<boolean>(() =>
    lsBool(LS_KEYS.markdownSidebarOpen, true),
  )
  const effectiveShowSidebar = showSidebar ?? localShowSidebar
  const [localCollapsedIds, setLocalCollapsedIds] = React.useState<Set<string>>(
    () => new Set(lsJson<string[]>(LS_KEYS.markdownCollapsedHeadingIds, [], parseStringArray)),
  )
  const effectiveCollapsedIds = collapsedIds ?? localCollapsedIds

  const handleToggleSidebar = React.useCallback(
    (show: boolean) => {
      if (onToggleSidebar) {
        onToggleSidebar(show)
      } else {
        setLocalShowSidebar(show)
        lsSetBool(LS_KEYS.markdownSidebarOpen, show)
      }
    },
    [onToggleSidebar],
  )

  const handleToggleCollapse = React.useCallback(
    (id: string) => {
      if (onToggleCollapse) {
        onToggleCollapse(id)
        return
      }
      setLocalCollapsedIds(prev => {
        const next = new Set(prev)
        if (next.has(id)) next.delete(id)
        else next.add(id)
        lsSetJson(LS_KEYS.markdownCollapsedHeadingIds, Array.from(next))
        return next
      })
    },
    [onToggleCollapse],
  )

  const allHeadingIds = React.useMemo(() => {
    const out = new Set<string>()
    for (const t of tokens) {
      if (t.type !== 'heading') continue
      const id = t.id || slugify(t.text || '')
      if (id) out.add(id)
    }
    return out
  }, [tokens])

  const handleExpandAll = React.useCallback(() => {
    if (onExpandAll) {
      onExpandAll()
      return
    }
    setLocalCollapsedIds(new Set())
    lsSetJson(LS_KEYS.markdownCollapsedHeadingIds, [])
  }, [onExpandAll])

  const handleCollapseAll = React.useCallback(() => {
    if (onCollapseAll) {
      onCollapseAll()
      return
    }
    setLocalCollapsedIds(allHeadingIds)
    lsSetJson(LS_KEYS.markdownCollapsedHeadingIds, Array.from(allHeadingIds))
  }, [allHeadingIds, onCollapseAll])

  const handleTocSelect = React.useCallback((id: string) => {
    if (onTocSelect) {
      onTocSelect(id)
      return
    }
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [onTocSelect])

  const visibleTokens = React.useMemo(() => {
    if (!effectiveCollapsedIds || effectiveCollapsedIds.size === 0) {
      return tokens
    }

    const result: TokenWithLines[] = []
    let skipUntilDepth: number | null = null

    for (const t of tokens) {
      if (t.type === 'heading') {
        const depth = t.depth || 1
        const id = t.id || slugify(t.text || '')

        if (skipUntilDepth !== null && depth <= skipUntilDepth) {
          skipUntilDepth = null
        }

        if (skipUntilDepth === null) {
          result.push(t)
          if (effectiveCollapsedIds.has(id)) {
            skipUntilDepth = depth
          }
        }
      } else {
        if (skipUntilDepth === null) {
          result.push(t)
        }
      }
    }
    return result
  }, [tokens, effectiveCollapsedIds])

  const handleMoveHeadingSection = React.useCallback(
    (id: string, direction: 'up' | 'down') => {
      if (!onTocReorder) return
      const toc = buildTocTree(tokens)
      const move = computeMarkdownTocMove({ root: toc, id, direction })
      if (!move) return
      onTocReorder(move.parentId, move.fromIndex, move.toIndex)
    },
    [onTocReorder, tokens],
  )

  const handleReorderHeadingSection = React.useCallback(
    (sourceId: string, targetId: string, position: 'before' | 'after') => {
      if (!onTocReorder) return
      const toc = buildTocTree(tokens)
      const move = computeMarkdownTocReorder({ root: toc, sourceId, targetId, position })
      if (!move) return
      onTocReorder(move.parentId, move.fromIndex, move.toIndex)
    },
    [onTocReorder, tokens],
  )

  const providedStickyHeadingTopPx = React.useMemo(
    () => getDefaultStickyHeadingTopPx(stickyHeadingTopPx),
    [stickyHeadingTopPx],
  )

  const effectiveStickyHeadingTopPx = providedStickyHeadingTopPx

  const body = React.useMemo(
    () => (
      <MarkdownTokenRenderer
        tokens={visibleTokens}
        activeDocumentPath={activeDocumentPath}
        highlightedLineRange={highlightedLineRange}
        markdownWordWrap={markdownWordWrap}
        markdownPresentationMode={false}
        uiPanelTextFontClass={uiPanelTextFontClass}
        uiPanelMonospaceTextClass={uiPanelMonospaceTextClass}
        stickyHeadingTopClass={stickyHeadingTopClass}
        stickyHeadingTopPx={effectiveStickyHeadingTopPx}
        mermaidFrontmatterConfig={mermaidFrontmatterConfig}
        rootThemeMode={rootThemeMode}
        previewOverlayScope={previewOverlayScope}
        previewOverlayPortalTarget={previewOverlayPortalTarget}
        markdownTextHighlight={markdownTextHighlight}
        codeAnnotations={codeAnnotations}
        geoDatasetIntegration={geoDatasetIntegration}
        annotateDisplayMode={annotateDisplayMode}
        selectionKind={selectionKind}
        highlightBackgroundColor={effectiveHighlightBackgroundColor}
        highlightUnderlineColor={effectiveHighlightUnderlineColor}
        collapsedIds={effectiveCollapsedIds}
        onToggleCollapse={handleToggleCollapse}
        viewerBlockEditingEnabled={!!onTocReorder || !!onInsertLineAfter || !!onReorderLineBlock}
        onMoveHeadingSection={handleMoveHeadingSection}
        onReorderHeadingSection={handleReorderHeadingSection}
        onInsertLineAfter={onInsertLineAfter}
        onReorderLineBlock={onReorderLineBlock}
        flashLine={flashLine}
      />
    ),
    [
      activeDocumentPath,
      effectiveHighlightBackgroundColor,
      effectiveHighlightUnderlineColor,
      geoDatasetIntegration,
      highlightedLineRange,
      markdownTextHighlight,
      markdownWordWrap,
      annotateDisplayMode,
      mermaidFrontmatterConfig,
      previewOverlayPortalTarget,
      previewOverlayScope,
      rootThemeMode,
      codeAnnotations,
      stickyHeadingTopClass,
      effectiveStickyHeadingTopPx,
      selectionKind,
      visibleTokens,
      uiPanelMonospaceTextClass,
      uiPanelTextFontClass,
      effectiveCollapsedIds,
      handleToggleCollapse,
      flashLine,
    ],
  )

  const frontmatterBlocks = React.useMemo(() => {
    if (!frontmatterModeEnabled) return null
    const yaml = String(frontmatterRawText || '').trim()
    const mermaid = String(frontmatterMermaidCode || '').trim()
    if (!yaml && !mermaid) return null

    const wrapClass = markdownWordWrap ? 'whitespace-pre-wrap break-words' : ''

    const opts: RenderOpts = {
      activeDocumentPath,
      highlightedLineRange,
      markdownWordWrap,
      markdownPresentationMode: false,
      uiPanelTextFontClass,
      uiPanelMonospaceTextClass,
      stickyHeadingTopClass,
      stickyHeadingTopPx: effectiveStickyHeadingTopPx,
      mermaidFrontmatterConfig: mermaidFrontmatterConfig as never,
      rootThemeMode,
      previewOverlayScope,
      previewOverlayPortalTarget,
      codeAnnotations,
      collapsedIds: effectiveCollapsedIds,
      onToggleCollapse: handleToggleCollapse,
      geoDatasetIntegration,
    }

    const mkCodeToken = (args: { lang: string; text: string; startLine: number }): TokenWithLines => {
      const lines = String(args.text || '').split('\n').length
      return {
        type: 'code',
        raw: args.text,
        text: args.text,
        lang: args.lang,
        info: args.lang,
        startLine: args.startLine,
        endLine: Math.max(args.startLine, args.startLine + Math.max(0, lines - 1)),
      } as unknown as TokenWithLines
    }

    const blocks: React.ReactNode[] = []

    if (yaml) {
      blocks.push(
        <MarkdownCodeBlock
          key="frontmatter:yaml"
          token={mkCodeToken({ lang: 'yaml', text: yaml, startLine: 1 })}
          annotateDisplayMode="inline"
          highlightClass=""
          opts={opts}
          wrapClass={wrapClass}
        />,
      )
    }

    if (mermaid) {
      blocks.push(
        <MarkdownCodeBlock
          key="frontmatter:mermaid"
          token={mkCodeToken({ lang: 'mermaid', text: mermaid, startLine: 1 })}
          annotateDisplayMode={annotateDisplayMode}
          highlightClass=""
          opts={opts}
          wrapClass={wrapClass}
        />,
      )
    }

    return <section className="mb-8">{blocks}</section>
  }, [
    activeDocumentPath,
    annotateDisplayMode,
    codeAnnotations,
    effectiveCollapsedIds,
    effectiveStickyHeadingTopPx,
    frontmatterMermaidCode,
    frontmatterModeEnabled,
    frontmatterRawText,
    geoDatasetIntegration,
    handleToggleCollapse,
    highlightedLineRange,
    markdownWordWrap,
    mermaidFrontmatterConfig,
    previewOverlayPortalTarget,
    previewOverlayScope,
    rootThemeMode,
    stickyHeadingTopClass,
    uiPanelMonospaceTextClass,
    uiPanelTextFontClass,
  ])

  return (
    <MarkdownPanelLayout
      tokens={tokens}
      uiPanelTextFontClass={uiPanelTextFontClass}
      uiPanelKeyValueTextSizeClass={uiPanelKeyValueTextSizeClass}
      showSidebar={effectiveShowSidebar}
      setShowSidebar={handleToggleSidebar}
      onTocSelect={handleTocSelect}
      onTocDoubleClick={onTocDoubleClick}
      onTocReorder={onTocReorder}
      collapsedIds={effectiveCollapsedIds}
      onToggleCollapse={handleToggleCollapse}
      onExpandAll={onExpandAll ?? handleExpandAll}
      onCollapseAll={onCollapseAll ?? handleCollapseAll}
      sourceFiles={sourceFiles}
      onSourceFileSelect={onSourceFileSelect}
      sidebarPosition={sidebarPosition}
    >
      <section
        ref={handleScrollRootRef}
        onScroll={onScroll}
        onContextMenu={onContextMenu}
        onClick={onClick}
        onDoubleClick={onDoubleClick}
        onMouseUp={onMouseUp}
        className={[
          'relative flex-1 min-h-0 px-8', // Removed py-2 to ensure sticky headers snap perfectly to top
          scrollClass,
          uiPanelTextFontClass,
        ].join(' ')}
        data-testid="markdown-preview-root"
        aria-label="Markdown Preview Content"
      >
        {frontmatterBlocks}
        <article
          className={
            contentClassName ||
            getMarkdownViewerWidthWrapperClassName(markdownViewerWidthMode || 'standard')
          }
        >
           {body}
        </article>
        {selectionToolbar}
      </section>
    </MarkdownPanelLayout>
  )
}
