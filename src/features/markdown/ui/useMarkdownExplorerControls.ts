import React from 'react'
import { LS_KEYS } from '@/lib/config'
import { lsBool, lsJson, lsSetBool, lsSetJson } from '@/lib/persistence'
import { parseStringArray } from '@/lib/persistence.parsers'
import { slugify } from 'grph-shared/markdown/slugify'

type HeadingTokenLike = {
  type?: unknown
  id?: unknown
  text?: unknown
}

export type UseMarkdownExplorerControlsArgs = {
  tokens: unknown[]
  showSidebar?: boolean
  onToggleSidebar?: (show: boolean) => void
  collapsedHeadingIds?: Set<string>
  onToggleCollapse?: (id: string) => void
  onExpandAll?: () => void
  onCollapseAll?: () => void
}

export type MarkdownExplorerControls = {
  showSidebar: boolean
  collapsedHeadingIds: Set<string>
  allCollapsed: boolean | undefined
  onToggleSidebar: (show: boolean) => void
  onToggleCollapse: (id: string) => void
  onExpandAll: () => void
  onCollapseAll: () => void
}

export function useMarkdownExplorerControls(
  args: UseMarkdownExplorerControlsArgs,
): MarkdownExplorerControls {
  const [localShowSidebar, setLocalShowSidebar] = React.useState<boolean>(() =>
    lsBool(LS_KEYS.markdownSidebarOpen, true),
  )
  const [localCollapsedIds, setLocalCollapsedIds] = React.useState<Set<string>>(
    () => new Set(lsJson<string[]>(LS_KEYS.markdownCollapsedHeadingIds, [], parseStringArray)),
  )

  const effectiveShowSidebar = args.showSidebar ?? localShowSidebar
  const effectiveCollapsedIds = args.collapsedHeadingIds ?? localCollapsedIds

  const allHeadingIds = React.useMemo(() => {
    const out = new Set<string>()
    const list = Array.isArray(args.tokens) ? args.tokens : []
    for (const t of list) {
      const token = t as HeadingTokenLike
      if (token?.type !== 'heading') continue
      const idRaw = String(token.id || '').trim()
      const id = idRaw || slugify(String(token.text || ''))
      if (id) out.add(id)
    }
    return out
  }, [args.tokens])

  const allCollapsed = React.useMemo(() => {
    if (allHeadingIds.size === 0) return undefined
    for (const id of allHeadingIds) {
      if (!effectiveCollapsedIds.has(id)) return false
    }
    return true
  }, [allHeadingIds, effectiveCollapsedIds])

  const onToggleSidebar = React.useCallback(
    (show: boolean) => {
      if (args.onToggleSidebar) {
        args.onToggleSidebar(show)
        return
      }
      setLocalShowSidebar(show)
      lsSetBool(LS_KEYS.markdownSidebarOpen, show)
    },
    [args.onToggleSidebar],
  )

  const onToggleCollapse = React.useCallback(
    (id: string) => {
      if (args.onToggleCollapse) {
        args.onToggleCollapse(id)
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
    [args.onToggleCollapse],
  )

  const onExpandAll = React.useCallback(() => {
    if (args.onExpandAll) {
      args.onExpandAll()
      return
    }
    setLocalCollapsedIds(new Set())
    lsSetJson(LS_KEYS.markdownCollapsedHeadingIds, [])
  }, [args.onExpandAll])

  const onCollapseAll = React.useCallback(() => {
    if (args.onCollapseAll) {
      args.onCollapseAll()
      return
    }
    setLocalCollapsedIds(allHeadingIds)
    lsSetJson(LS_KEYS.markdownCollapsedHeadingIds, Array.from(allHeadingIds))
  }, [allHeadingIds, args.onCollapseAll])

  return {
    showSidebar: effectiveShowSidebar,
    collapsedHeadingIds: effectiveCollapsedIds,
    allCollapsed,
    onToggleSidebar,
    onToggleCollapse,
    onExpandAll,
    onCollapseAll,
  }
}
