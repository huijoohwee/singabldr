import React from 'react'
import type { GraphData, GraphNode, GraphEdge, SelectionAnchorIds } from '@/lib/graph/types'
import {
  applyGraphDataTableFilters,
  filterRows,
  getRowFieldText,
  type GraphDataTableFilterClause,
  type GraphDataTableFilterMatch,
  type GraphDataTableSortRule,
  type UnifiedRow,
} from '@/features/graph-data-table/graphDataTable'
import {
  type GraphDataTableScope,
} from '../BottomPanelCuratorModels'
import { buildSelectionSubgraphForAnchorIds } from '@/lib/graph/file'
import { normalizeSelectionIds } from '@/components/GraphCanvas/highlight'
import type { TraversalSummary } from '@/features/panels/utils/orchestratorTraversal'

interface UseBottomPanelCuratorVisibleRowsParams {
  nodes: GraphNode[]
  edges: GraphEdge[]
  query: string
  graphDataTableScope: GraphDataTableScope
  graphDataTableFilterMatch: GraphDataTableFilterMatch
  graphDataTableFilterClauses: ReadonlyArray<GraphDataTableFilterClause>
  graphDataTableViewMode: 'allRows' | 'selectionNeighborhood' | 'traversalSequence'
  selectedNodeId: string | null
  selectedEdgeId: string | null
  selectedNodeIds: string[]
  selectedEdgeIds: string[]
  isGraphDataTableAutoSortEnabled: boolean
  graphDataTableSortRules: ReadonlyArray<GraphDataTableSortRule>
  lastTraversalSummary: TraversalSummary | null
}

export function useBottomPanelCuratorVisibleRows({
  nodes,
  edges,
  query,
  graphDataTableScope,
  graphDataTableFilterMatch,
  graphDataTableFilterClauses,
  graphDataTableViewMode,
  selectedNodeId,
  selectedEdgeId,
  selectedNodeIds,
  selectedEdgeIds,
  isGraphDataTableAutoSortEnabled,
  graphDataTableSortRules,
  lastTraversalSummary,
}: UseBottomPanelCuratorVisibleRowsParams): UnifiedRow[] {
  const activeSelectedNodeId = graphDataTableViewMode === 'selectionNeighborhood' ? selectedNodeId : null
  const activeSelectedEdgeId = graphDataTableViewMode === 'selectionNeighborhood' ? selectedEdgeId : null
  const activeSelectedNodeIds = graphDataTableViewMode === 'selectionNeighborhood' ? selectedNodeIds : null
  const activeSelectedEdgeIds = graphDataTableViewMode === 'selectionNeighborhood' ? selectedEdgeIds : null

  const selectionNeighborhoodSets = React.useMemo(() => {
    if (graphDataTableViewMode !== 'selectionNeighborhood') return null
    const selectedNodes = activeSelectedNodeIds || []
    const selectedEdges = activeSelectedEdgeIds || []
    if (!activeSelectedNodeId && !activeSelectedEdgeId && selectedNodes.length === 0 && selectedEdges.length === 0) {
      return null
    }
    const data: GraphData = { type: 'Graph', nodes, edges }
    const selectionAnchorIds: SelectionAnchorIds = normalizeSelectionIds({
      selectedNodeId: activeSelectedNodeId,
      selectedEdgeId: activeSelectedEdgeId,
      selectedNodeIds: selectedNodes,
      selectedEdgeIds: selectedEdges,
    })
    const selectionSubgraph = buildSelectionSubgraphForAnchorIds(data, selectionAnchorIds)
    if (!selectionSubgraph) return null
    return {
      nodeIdSet: new Set<string>(selectionSubgraph.nodes.map(n => String(n.id))),
      edgeIdSet: new Set<string>(selectionSubgraph.edges.map(e => String(e.id))),
    }
  }, [
    graphDataTableViewMode,
    nodes,
    edges,
    activeSelectedNodeId,
    activeSelectedEdgeId,
    activeSelectedNodeIds,
    activeSelectedEdgeIds,
  ])

  const traversalData = React.useMemo(() => {
    if (!lastTraversalSummary || !Array.isArray(lastTraversalSummary.edgeIds)) return null
    if (lastTraversalSummary.edgeIds.length === 0) return null
    const edgeStepMap = new Map<string, number>()
    for (let index = 0; index < lastTraversalSummary.edgeIds.length; index += 1) {
      const id = String(lastTraversalSummary.edgeIds[index] ?? '')
      if (!id || edgeStepMap.has(id)) continue
      edgeStepMap.set(id, index + 1)
    }
    if (edgeStepMap.size === 0) return null
    const edgeIdSet = new Set<string>(edgeStepMap.keys())
    const nodeIdSet = new Set<string>()
    for (const edge of edges) {
      const id = String(edge.id)
      if (!edgeIdSet.has(id)) continue
      nodeIdSet.add(String(edge.source))
      nodeIdSet.add(String(edge.target))
    }
    return { edgeStepMap, edgeIdSet, nodeIdSet }
  }, [edges, lastTraversalSummary])

  const rows = React.useMemo<UnifiedRow[]>(() => {
    const traversalEdgeStepMap = traversalData?.edgeStepMap ?? null
    const nodeRows: UnifiedRow[] = nodes.map(n => ({
      kind: 'node',
      id: n.id,
      label: n.label,
      type: n.type,
      properties: n.properties,
      metadata: n.metadata,
    }))
    const edgeRows: UnifiedRow[] = edges.map(e => {
      const traversalStep =
        traversalEdgeStepMap && traversalEdgeStepMap.size > 0
          ? traversalEdgeStepMap.get(String(e.id))
          : undefined
      return {
        kind: 'edge',
        id: e.id,
        label: e.label,
        source: e.source,
        target: e.target,
        properties: e.properties,
        metadata: e.metadata,
        traversalStep,
      }
    })
    return [...nodeRows, ...edgeRows]
  }, [edges, nodes, traversalData])

  const visibleRows = React.useMemo(() => {
    const queryFilteredRows = filterRows(rows, query, graphDataTableScope)
    const filteredRows = applyGraphDataTableFilters(
      queryFilteredRows,
      graphDataTableFilterMatch,
      graphDataTableFilterClauses,
    )

    let baseRows = filteredRows
    if (selectionNeighborhoodSets) {
      baseRows = filteredRows.filter(row => {
        if (row.kind === 'node') return selectionNeighborhoodSets.nodeIdSet.has(row.id)
        if (row.kind === 'edge') return selectionNeighborhoodSets.edgeIdSet.has(row.id)
        return false
      })
    }

    if (
      graphDataTableViewMode === 'traversalSequence' &&
      traversalData &&
      graphDataTableSortRules.length === 0
    ) {
      const nodeRows = filteredRows.filter(
        row => row.kind === 'node' && traversalData.nodeIdSet.has(row.id),
      )
      const edgeRows = filteredRows
        .filter(row => row.kind === 'edge' && traversalData.edgeIdSet.has(row.id))
        .sort((a, b) => {
          const aStep = a.traversalStep ?? Number.MAX_SAFE_INTEGER
          const bStep = b.traversalStep ?? Number.MAX_SAFE_INTEGER
          if (aStep !== bStep) return aStep - bStep
          const aId = a.id || ''
          const bId = b.id || ''
          if (aId < bId) return -1
          if (aId > bId) return 1
          return 0
        })
      baseRows = [...nodeRows, ...edgeRows]
    }

    if (!isGraphDataTableAutoSortEnabled || graphDataTableSortRules.length === 0) return baseRows

    const rules = graphDataTableSortRules
    return [...baseRows].sort((a, b) => {
      for (const rule of rules) {
        const dir = rule.dir === 'desc' ? -1 : 1
        const av = getRowFieldText(a, rule.key)
        const bv = getRowFieldText(b, rule.key)
        const aText = typeof av === 'string' ? av : av == null ? '' : String(av)
        const bText = typeof bv === 'string' ? bv : bv == null ? '' : String(bv)
        const cmp = aText.localeCompare(bText) * dir
        if (cmp !== 0) return cmp
      }
      return 0
    })
  }, [
    graphDataTableFilterClauses,
    graphDataTableFilterMatch,
    graphDataTableScope,
    graphDataTableSortRules,
    graphDataTableViewMode,
    isGraphDataTableAutoSortEnabled,
    query,
    rows,
    selectionNeighborhoodSets,
    traversalData,
  ])

  return visibleRows
}
