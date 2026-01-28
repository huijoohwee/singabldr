import React from 'react'
import { MarkdownTableOfContents } from '@/features/markdown/ui/MarkdownTableOfContents'
import { UI_THEME_TOKENS } from '@/lib/ui/theme-tokens'
import { UI_COPY } from '@/lib/config'
import type { TokenWithLines } from './markdownPreviewLex'
import { slugify } from '@/features/parsers/markdownJsonLd'
import { useGraphStore } from '@/hooks/useGraphStore'
import { getIconSizeClass } from '@/lib/ui'
import { applyComposedGraphFromSourceFiles } from '@/features/source-files/applyComposedGraphFromSourceFiles'
import { ChevronDown, ChevronRight, FolderPlus, FilePlus, FileText } from 'lucide-react'
import { createNewMarkdownSourceFileAndOpenViewer } from '@/features/source-files/createNewMarkdownSourceFile'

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
  sidebarPosition?: 'left' | 'right'
  collapsedIds?: Set<string>
  onToggleCollapse?: (id: string) => void
  onExpandAll?: () => void
  onCollapseAll?: () => void
  allCollapsed?: boolean
  hideSidebarHeader?: boolean
  sourceFiles?: Array<{ id: string; name: string; text?: string; active?: boolean }>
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
    sidebarPosition = 'left',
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

  const uiIconScale = useGraphStore(s => s.uiIconScale)
  const sidebarIconClassName = getIconSizeClass(uiIconScale)

  const reorderSourceFiles = useGraphStore(s => s.reorderSourceFiles)

  const [draggingSourceFileId, setDraggingSourceFileId] = React.useState<string | null>(null)
  const [dragOverSourceFileId, setDragOverSourceFileId] = React.useState<string | null>(null)

  const [selectedSourceFolderPath, setSelectedSourceFolderPath] = React.useState<string>('')
  const [expandedSourceFolderPaths, setExpandedSourceFolderPaths] = React.useState<Set<string>>(() => new Set(['']))

  const sourceFileTree = React.useMemo(() => {
    type TreeNode = {
      kind: 'folder' | 'file'
      key: string
      label: string
      path: string
      depth: number
      fileId?: string
      active?: boolean
      children?: TreeNode[]
    }
    const root: TreeNode = {
      kind: 'folder',
      key: '',
      label: '',
      path: '',
      depth: 0,
      children: [],
    }
    const byPath = new Map<string, TreeNode>()
    byPath.set('', root)

    const list = Array.isArray(sourceFiles) ? sourceFiles : []
    for (const f of list) {
      const rawName = String(f?.name || '').trim()
      if (!rawName) continue
      const normalized = rawName.replace(/\\/g, '/')
      const parts = normalized.split('/').filter(Boolean)
      if (parts.length === 0) continue

      let parentPath = ''
      for (let i = 0; i < parts.length - 1; i += 1) {
        const seg = String(parts[i] || '').trim()
        if (!seg) continue
        const nextPath = parentPath ? `${parentPath}/${seg}` : seg
        if (!byPath.has(nextPath)) {
          const node: TreeNode = {
            kind: 'folder',
            key: `folder:${nextPath}`,
            label: seg,
            path: nextPath,
            depth: nextPath.split('/').length,
            children: [],
          }
          byPath.set(nextPath, node)
          const parent = byPath.get(parentPath)
          if (parent?.children) parent.children.push(node)
        }
        parentPath = nextPath
      }

      const leafLabel = String(parts[parts.length - 1] || '').trim() || rawName
      const parent = byPath.get(parentPath)
      if (!parent?.children) continue
      parent.children.push({
        kind: 'file',
        key: `file:${String(f.id || rawName)}`,
        label: leafLabel,
        path: normalized,
        depth: parts.length,
        fileId: String(f.id || ''),
        active: !!f.active,
      })
    }

    const folders: string[] = []
    for (const [k, v] of byPath.entries()) {
      if (!k) continue
      if (v.kind !== 'folder') continue
      folders.push(k)
    }

    return { root, folders }
  }, [sourceFiles])

  const visibleSourceFileNodes = React.useMemo(() => {
    type VisibleNode = {
      kind: 'folder' | 'file'
      key: string
      label: string
      path: string
      depth: number
      fileId?: string
      active?: boolean
      hasChildren?: boolean
    }

    const out: VisibleNode[] = []
    const walk = (node: any) => {
      const children = Array.isArray(node?.children) ? node.children : []
      for (const child of children) {
        const isFolder = child.kind === 'folder'
        const hasChildren = isFolder && Array.isArray(child.children) && child.children.length > 0
        out.push({
          kind: child.kind,
          key: child.key,
          label: child.label,
          path: child.path,
          depth: child.depth,
          fileId: child.fileId,
          active: child.active,
          hasChildren,
        })
        if (isFolder && expandedSourceFolderPaths.has(String(child.path || ''))) {
          walk(child)
        }
      }
    }
    walk(sourceFileTree.root)
    return out
  }, [expandedSourceFolderPaths, sourceFileTree.root])

  const handleToggleSourceFolder = React.useCallback((path: string) => {
    const nextPath = String(path || '')
    setExpandedSourceFolderPaths(prev => {
      const next = new Set(prev)
      if (next.has(nextPath)) next.delete(nextPath)
      else next.add(nextPath)
      next.add('')
      return next
    })
  }, [])

  const sidebarBorderClass = sidebarPosition === 'right' ? 'border-l' : 'border-r'
  const sidebarHeaderLabelClassName = [
    'text-sm font-medium truncate',
    UI_THEME_TOKENS.text.tertiary,
    uiPanelTextFontClass,
  ].join(' ')
  const treeIndentBasePx = 6
  const treeIndentStepPx = 12
  const renderAside = (
    <aside
      className={`flex-shrink-0 flex flex-col h-full ${sidebarBorderClass} ${UI_THEME_TOKENS.panel.border} ${UI_THEME_TOKENS.panel.headerBg} transition-all duration-300 ${
        showSidebar ? sidebarWidth : 'w-0 overflow-hidden'
      }`}
    >
      {!hideSidebarHeader && (
        <header className={`flex items-center justify-between p-2 border-b ${UI_THEME_TOKENS.panel.border}`}>
          <h2
            className={[
              uiPanelTextFontClass,
              uiPanelMicroLabelTextSizeClass || uiPanelKeyValueTextSizeClass || 'text-[10px]',
              'font-semibold uppercase tracking-wide truncate',
              UI_THEME_TOKENS.text.tertiary,
            ].join(' ')}
          >
            {UI_COPY.markdownPreviewContentsLabel}
          </h2>
          <span className="flex items-center gap-1">
            {hasHeadings && (onExpandAll || onCollapseAll) && (
              <button
                type="button"
                className={`p-0.5 rounded-sm transition-colors ${UI_THEME_TOKENS.button.text} ${UI_THEME_TOKENS.button.hoverBg}`}
                title={allCollapsed ? 'Expand All' : 'Collapse All'}
                aria-label={allCollapsed ? 'Expand All' : 'Collapse All'}
                onClick={() => {
                  if (allCollapsed) {
                    onExpandAll?.()
                    return
                  }
                  onCollapseAll?.()
                }}
              >
                <ChevronDown
                  className={`${sidebarIconClassName} ${UI_THEME_TOKENS.text.secondary} transition-transform ${allCollapsed ? '' : 'rotate-180'}`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            )}
          </span>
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
                  <header className={[`px-2 py-1 ${UI_THEME_TOKENS.panel.bg}`, 'flex items-center justify-between gap-2'].join(' ')}>
                    <span className={sidebarHeaderLabelClassName}>{UI_COPY.markdownPreviewSourceFilesLabel}</span>
                    <span className="flex items-center gap-1">
                      <button
                        type="button"
                        className={`p-0.5 rounded-sm transition-colors ${UI_THEME_TOKENS.button.text} ${UI_THEME_TOKENS.button.hoverBg}`}
                        aria-label="New folder"
                        title="New folder"
                        onClick={() => {
                          const existingFolders = new Set(sourceFileTree.folders.map(v => v.toLowerCase()))
                          let n = 1
                          let folder = `folder-${n}`
                          while (existingFolders.has(folder.toLowerCase())) {
                            n += 1
                            folder = `folder-${n}`
                          }
                          setExpandedSourceFolderPaths(prev => {
                            const next = new Set(prev)
                            next.add(folder)
                            next.add('')
                            return next
                          })
                          setSelectedSourceFolderPath(folder)
                          createNewMarkdownSourceFileAndOpenViewer({ parentPath: folder })
                        }}
                      >
                        <FolderPlus className={sidebarIconClassName} strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        className={`p-0.5 rounded-sm transition-colors ${UI_THEME_TOKENS.button.text} ${UI_THEME_TOKENS.button.hoverBg}`}
                        aria-label="New source file"
                        title="New source file"
                        onClick={() => {
                          const parent = String(selectedSourceFolderPath || '').trim() || null
                          if (parent) {
                            setExpandedSourceFolderPaths(prev => {
                              const next = new Set(prev)
                              next.add(parent)
                              next.add('')
                              return next
                            })
                          }
                          createNewMarkdownSourceFileAndOpenViewer({ parentPath: parent })
                        }}
                      >
                        <FilePlus className={sidebarIconClassName} strokeWidth={1.5} />
                      </button>
                    </span>
                  </header>
                  <ul className="flex flex-col">
                    {visibleSourceFileNodes.map(node => {
                      const isFolder = node.kind === 'folder'
                      const expanded = isFolder && expandedSourceFolderPaths.has(node.path)
                      const isSelectedFolder = isFolder && selectedSourceFolderPath === node.path
                      const indentPx = Math.max(0, node.depth - 1) * treeIndentStepPx
                      const rowClassName = [
                        `border-b ${UI_THEME_TOKENS.panel.divider} last:border-b-0 px-2 py-1`,
                        'flex items-center gap-2 border-l-2',
                        node.active ? UI_THEME_TOKENS.table.rowSelected : UI_THEME_TOKENS.table.rowHoverAmber,
                        dragOverSourceFileId === node.fileId ? UI_THEME_TOKENS.table.rowSelectedBorder : '',
                        isSelectedFolder ? UI_THEME_TOKENS.table.rowSelected : '',
                        'min-w-0 overflow-hidden cursor-pointer select-none',
                      ]
                        .filter(Boolean)
                        .join(' ')

                      const icon = isFolder ? (
                        node.hasChildren ? (
                          expanded ? (
                            <ChevronDown className={sidebarIconClassName} strokeWidth={1.5} />
                          ) : (
                            <ChevronRight className={sidebarIconClassName} strokeWidth={1.5} />
                          )
                        ) : (
                          <ChevronRight className={`${sidebarIconClassName} opacity-30`} strokeWidth={1.5} />
                        )
                      ) : (
                        <FileText className={sidebarIconClassName} strokeWidth={1.5} />
                      )

                      if (isFolder) {
                        return (
                          <li key={node.key}>
                            <button
                              type="button"
                              className={rowClassName}
                              style={{ paddingLeft: treeIndentBasePx + indentPx }}
                              onClick={() => {
                                setSelectedSourceFolderPath(node.path)
                                handleToggleSourceFolder(node.path)
                              }}
                              title={node.path}
                            >
                              {icon}
                              <span
                                className={[
                                  'min-w-0 flex-1 text-[12px] truncate transition-colors font-semibold',
                                  UI_THEME_TOKENS.text.primary,
                                  uiPanelTextFontClass,
                                ].join(' ')}
                              >
                                {node.label}
                              </span>
                            </button>
                          </li>
                        )
                      }

                      const isActiveFile = !!node.fileId && Array.isArray(sourceFiles) ? !!sourceFiles.find(f => f.id === node.fileId && f.active) : false
                      const activeTocTokens = isActiveFile ? tokens : null
                      return (
                        <li key={node.key}>
                          <button
                            type="button"
                            className={rowClassName}
                            style={{ paddingLeft: treeIndentBasePx + indentPx }}
                            draggable
                            onClick={() => {
                              if (node.fileId) onSourceFileSelect?.(node.fileId)
                              const parentPath = String(node.path || '').split('/').slice(0, -1).join('/')
                              setSelectedSourceFolderPath(parentPath)
                              if (parentPath) {
                                setExpandedSourceFolderPaths(prev => {
                                  const next = new Set(prev)
                                  next.add(parentPath)
                                  next.add('')
                                  return next
                                })
                              }
                            }}
                            onDragStart={e => {
                              const t = e.target as HTMLElement | null
                              if (t?.tagName && ['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON', 'A', 'LABEL'].includes(t.tagName)) {
                                e.preventDefault()
                                return
                              }
                              const id = String(node.fileId || '')
                              if (!id) return
                              setDraggingSourceFileId(id)
                              setDragOverSourceFileId(id)
                              e.dataTransfer.effectAllowed = 'move'
                              e.dataTransfer.setData('text/plain', id)
                            }}
                            onDragOver={e => {
                              e.preventDefault()
                              if (!draggingSourceFileId) return
                              e.dataTransfer.dropEffect = 'move'
                              if (node.fileId) setDragOverSourceFileId(node.fileId)
                            }}
                            onDrop={e => {
                              e.preventDefault()
                              const toId = String(node.fileId || '')
                              if (!toId) return
                              const from = draggingSourceFileId || e.dataTransfer.getData('text/plain')
                              if (!from || from === toId) return
                              reorderSourceFiles(from, toId)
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
                                if (dragOverSourceFileId === node.fileId) setDragOverSourceFileId(null)
                              }
                            }}
                            title={node.path}
                          >
                            {icon}
                            <bdi
                              className={[
                                'min-w-0 flex-1 text-sm truncate transition-colors',
                                node.active ? 'font-medium' : UI_THEME_TOKENS.text.primary,
                                uiPanelTextFontClass,
                              ].join(' ')}
                            >
                              {node.label}
                            </bdi>
                          </button>
                          {activeTocTokens && activeTocTokens.length > 0 ? (
                            <MarkdownTableOfContents
                              tokens={activeTocTokens}
                              onSelect={onTocSelect}
                              onDoubleClick={onTocDoubleClick}
                              onReorder={onTocReorder}
                              uiPanelTextFontClass={uiPanelTextFontClass}
                              uiPanelKeyValueTextSizeClass={'text-sm'}
                              className=""
                              paddingClassName="py-1"
                              indentBasePx={treeIndentBasePx + indentPx}
                              indentStepPx={10}
                              allCollapsed={allCollapsed}
                              collapsedIds={collapsedIds}
                              onToggleCollapse={onToggleCollapse}
                            />
                          ) : null}
                        </li>
                      )
                    })}
                  </ul>
                </section>
              )}
              {tokens && (!sourceFiles || sourceFiles.length === 0) ? (
                <MarkdownTableOfContents
                  tokens={tokens}
                  onSelect={onTocSelect}
                  onDoubleClick={onTocDoubleClick}
                  onReorder={onTocReorder}
                  uiPanelTextFontClass={uiPanelTextFontClass}
                  uiPanelKeyValueTextSizeClass={'text-sm'}
                  className="flex-1"
                  indentBasePx={treeIndentBasePx}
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
  )

  return (
    <section className={`flex flex-1 min-h-0 relative h-full ${className || ''}`}>
      {sidebarPosition === 'left' ? renderAside : null}
      <main className="flex-1 flex flex-col min-w-0 relative">{children}</main>
      {sidebarPosition === 'right' ? renderAside : null}
    </section>
  )
}
