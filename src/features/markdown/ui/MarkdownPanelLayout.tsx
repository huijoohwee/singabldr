import React from 'react'
import { MarkdownTableOfContents } from '@/features/markdown/ui/MarkdownTableOfContents'
import { ChevronDown } from 'lucide-react'
import { UI_THEME_TOKENS } from '@/lib/ui/theme-tokens'
import { UI_COPY } from '@/lib/config'
import type { TokenWithLines } from './markdownPreviewLex'
import { slugify } from '@/features/parsers/markdownJsonLd'
import { useGraphStore } from '@/hooks/useGraphStore'
import IconButton from '@/components/IconButton'
import { getIconSizeClass } from '@/lib/ui'
import { GripDotsIcon } from '@/features/graph-fields/ui/graphFieldIcons'
import { applyComposedGraphFromSourceFiles } from '@/features/source-files/applyComposedGraphFromSourceFiles'

export type MarkdownPanelLayoutProps = {
  children: React.ReactNode
  tokens?: TokenWithLines[]
  uiPanelTextFontClass: string
  uiPanelKeyValueTextSizeClass?: string
  uiPanelMicroLabelTextSizeClass?: string
  showSidebar: boolean
  setShowSidebar: (show: boolean) => void
  onTocSelect?: (id: string) => void
  onTocDoubleClick?: (id: string) => void
  onTocReorder?: (parentId: string | null, fromIndex: number, toIndex: number) => void
  sidebarContent?: React.ReactNode
  className?: string
  sidebarWidth?: string
  collapsedIds?: Set<string>
  onToggleCollapse?: (id: string) => void
  onExpandAll?: () => void
  onCollapseAll?: () => void
  allCollapsed?: boolean
  hideSidebarHeader?: boolean
  sourceFiles?: Array<{ id: string; name: string; active?: boolean }>
  onSourceFileSelect?: (id: string) => void
}

export type MarkdownViewerWidthMode = 'standard' | 'wide'

export function MarkdownPanelLayout(props: MarkdownPanelLayoutProps) {
  const {
    children,
    tokens,
    uiPanelTextFontClass,
    uiPanelKeyValueTextSizeClass,
    uiPanelMicroLabelTextSizeClass,
    showSidebar,
    onTocSelect,
    onTocDoubleClick,
    onTocReorder,
    sidebarContent,
    className,
    sidebarWidth = 'w-64',
    collapsedIds,
    onToggleCollapse,
    onExpandAll,
    onCollapseAll,
    allCollapsed: propsAllCollapsed,
    hideSidebarHeader,
    sourceFiles,
    onSourceFileSelect,
  } = props

  const [localAllCollapsed, setLocalAllCollapsed] = React.useState(false)
  const hasHeadings = React.useMemo(() => {
    if (!tokens || tokens.length === 0) return false
    for (const t of tokens) {
      if (t.type === 'heading') return true
    }
    return false
  }, [tokens])

  const derivedAllCollapsed = React.useMemo(() => {
    if (!onExpandAll && !onCollapseAll) return undefined
    if (!tokens || !collapsedIds) return undefined

    const allHeadingIds = new Set<string>()
    tokens.forEach(t => {
      if (t.type !== 'heading') return
      const rawId = typeof t.id === 'string' ? t.id.trim() : ''
      const id = rawId || slugify(String(t.text || ''))
      if (id) allHeadingIds.add(id)
    })

    if (allHeadingIds.size === 0) return false
    for (const id of allHeadingIds) {
      if (!collapsedIds.has(id)) return false
    }
    return true
  }, [collapsedIds, onCollapseAll, onExpandAll, tokens])

  const allCollapsed = propsAllCollapsed ?? derivedAllCollapsed ?? localAllCollapsed

  const handleToggleAll = () => {
    if (allCollapsed) {
      if (onExpandAll) onExpandAll()
      else setLocalAllCollapsed(false)
    } else {
      if (onCollapseAll) onCollapseAll()
      else setLocalAllCollapsed(true)
    }
  }

  const uiIconScale = useGraphStore(s => s.uiIconScale)
  const uiIconStrokeWidth = useGraphStore(s => s.uiIconStrokeWidth)
  const iconSizeClass = getIconSizeClass(uiIconScale)
  const reorderSourceFiles = useGraphStore(s => s.reorderSourceFiles)

  const [draggingSourceFileId, setDraggingSourceFileId] = React.useState<string | null>(null)
  const [dragOverSourceFileId, setDragOverSourceFileId] = React.useState<string | null>(null)

  return (
    <section className={`flex flex-1 min-h-0 relative h-full ${className || ''}`}>
      <aside
        className={`flex-shrink-0 flex flex-col h-full border-r ${UI_THEME_TOKENS.panel.border} ${UI_THEME_TOKENS.panel.headerBg} transition-all duration-300 ${
          showSidebar ? sidebarWidth : 'w-0 overflow-hidden'
        }`}
      >
        {!hideSidebarHeader && (
          <header className={`flex items-center justify-between p-2 border-b ${UI_THEME_TOKENS.panel.border}`}>
            <h2
              className={[
                uiPanelTextFontClass,
                uiPanelMicroLabelTextSizeClass || uiPanelKeyValueTextSizeClass || 'text-xs',
                'font-semibold',
                UI_THEME_TOKENS.text.tertiary,
                'uppercase truncate',
              ].join(' ')}
            >
              {UI_COPY.markdownPreviewContentsLabel}
            </h2>
            <div className="flex items-center gap-1">
              {hasHeadings && (onExpandAll || onCollapseAll) && (
                <IconButton
                  className="App-toolbar__btn flex items-center justify-center"
                  title={allCollapsed ? 'Expand All' : 'Collapse All'}
                  onClick={handleToggleAll}
                  showTooltip
                >
                  <ChevronDown
                    className={`${iconSizeClass} transition-transform ${allCollapsed ? '' : 'rotate-180'}`}
                    strokeWidth={uiIconStrokeWidth}
                  />
                </IconButton>
              )}
            </div>
          </header>
        )}
          {sidebarContent ? (
            sidebarContent
          ) : (
            <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
              {tokens || (sourceFiles && sourceFiles.length > 0) ? (
                <nav className="flex-1 overflow-auto" aria-label="Table of Contents">
                  {sourceFiles && sourceFiles.length > 0 && (
                    <section className={`border-b ${UI_THEME_TOKENS.panel.border}`} aria-label={UI_COPY.markdownPreviewSourceFilesLabel}>
                      <header className={`px-2 py-1 text-[10px] font-semibold ${UI_THEME_TOKENS.text.tertiary} uppercase ${UI_THEME_TOKENS.panel.bg}`}>
                        {UI_COPY.markdownPreviewSourceFilesLabel}
                      </header>
                      <ul className="flex flex-col">
                        {sourceFiles.map(f => (
                          <li key={f.id}>
                            <div
                              className={[
                                `border-b ${UI_THEME_TOKENS.panel.divider} last:border-b-0 px-2 py-1.5`,
                                'flex items-center gap-2 border-l-2',
                                f.active ? UI_THEME_TOKENS.table.rowSelected : UI_THEME_TOKENS.table.rowHoverAmber,
                                dragOverSourceFileId === f.id ? UI_THEME_TOKENS.table.rowSelectedBorder : '',
                                'min-w-0 overflow-hidden cursor-pointer',
                              ]
                                .filter(Boolean)
                                .join(' ')}
                              draggable
                              onClick={() => onSourceFileSelect?.(f.id)}
                              onDragStart={e => {
                                const t = e.target as HTMLElement | null
                                if (t?.tagName && ['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON', 'A', 'LABEL'].includes(t.tagName)) {
                                  e.preventDefault()
                                  return
                                }
                                setDraggingSourceFileId(f.id)
                                setDragOverSourceFileId(f.id)
                                e.dataTransfer.effectAllowed = 'move'
                                e.dataTransfer.setData('text/plain', f.id)
                              }}
                              onDragOver={e => {
                                e.preventDefault()
                                if (!draggingSourceFileId) return
                                e.dataTransfer.dropEffect = 'move'
                                setDragOverSourceFileId(f.id)
                              }}
                              onDrop={e => {
                                e.preventDefault()
                                const from = draggingSourceFileId || e.dataTransfer.getData('text/plain')
                                if (!from || from === f.id) return
                                reorderSourceFiles(from, f.id)
                                applyComposedGraphFromSourceFiles()
                                setDraggingSourceFileId(null)
                                setDragOverSourceFileId(null)
                              }}
                              onDragEnd={() => {
                                setDraggingSourceFileId(null)
                                setDragOverSourceFileId(null)
                              }}
                              onDragLeave={e => {
                                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                                  if (dragOverSourceFileId === f.id) setDragOverSourceFileId(null)
                                }
                              }}
                              title={f.name}
                            >
                              <GripDotsIcon className={`${iconSizeClass} ${UI_THEME_TOKENS.text.tertiary}`} />
                              <div
                                className={[
                                  'min-w-0 flex-1 text-xs truncate transition-colors',
                                  f.active ? 'font-medium' : UI_THEME_TOKENS.text.primary,
                                  uiPanelTextFontClass,
                                ].join(' ')}
                              >
                                {f.name}
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {tokens ? (
                    <MarkdownTableOfContents
                      tokens={tokens}
                      onSelect={onTocSelect}
                      onDoubleClick={onTocDoubleClick}
                      onReorder={onTocReorder}
                      uiPanelTextFontClass={uiPanelTextFontClass}
                      uiPanelKeyValueTextSizeClass={uiPanelKeyValueTextSizeClass}
                      className="flex-1"
                      allCollapsed={allCollapsed}
                      collapsedIds={collapsedIds}
                      onToggleCollapse={onToggleCollapse}
                    />
                  ) : null}
                </nav>
              ) : null}
            </div>
          )}
      </aside>

      <main className="flex-1 flex flex-col min-w-0 relative">
        {children}
      </main>
    </section>
  )
}
