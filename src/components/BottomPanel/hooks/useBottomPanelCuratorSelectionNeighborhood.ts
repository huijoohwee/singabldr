import React from 'react'
import type { GraphData, GraphNode, GraphEdge } from '@/lib/graph/types'
import { readSelectionSubgraphMembershipForAnchorIds } from '@/lib/graph/file'
import { useSelectionAnchorIds } from '@/components/GraphCanvas/highlight'
import { buildScopedGraphSemanticKey } from '@/lib/graph/semanticKey'
import {
  hashScopedStringArraySignature,
  hashSignatureParts,
  normalizeStringArrayForSignature,
} from '@/lib/hash/signature'

interface UseBottomPanelCuratorSelectionNeighborhoodParams {
  nodes: GraphNode[]
  edges: GraphEdge[]
  graphDataRevision?: number
  graphDataTableViewMode: 'allRows' | 'selectionNeighborhood' | 'traversalSequence'
  selectedNodeId: string | null
  selectedEdgeId: string | null
  selectedNodeIds: string[]
  selectedEdgeIds: string[]
}

export function useBottomPanelCuratorSelectionNeighborhood({
  nodes,
  edges,
  graphDataRevision = 0,
  graphDataTableViewMode,
  selectedNodeId,
  selectedEdgeId,
  selectedNodeIds,
  selectedEdgeIds,
}: UseBottomPanelCuratorSelectionNeighborhoodParams) {
  const selectionAnchorIds = useSelectionAnchorIds({
    selectedNodeId,
    selectedEdgeId,
    selectedNodeIds,
    selectedEdgeIds,
  })
  const currentGraphData = React.useMemo<GraphData>(() => ({ type: 'Graph', nodes, edges }), [edges, nodes])
  const graphDataSemanticKey = React.useMemo(() => {
    return buildScopedGraphSemanticKey('bottom-panel-curator-selection-base-graph', {
      graphData: currentGraphData,
      graphRevision: graphDataRevision,
    })
  }, [currentGraphData, graphDataRevision])
  const graphData = React.useMemo<GraphData>(() => currentGraphData, [currentGraphData, graphDataSemanticKey])
  const selectionNodeIdsSignature = React.useMemo(
    () =>
      hashScopedStringArraySignature(
        'bottom-panel-curator-selection-node-ids',
        selectionAnchorIds.selectionNodeIds,
      ),
    [selectionAnchorIds.selectionNodeIds],
  )
  const selectionEdgeIdsSignature = React.useMemo(
    () =>
      hashScopedStringArraySignature(
        'bottom-panel-curator-selection-edge-ids',
        selectionAnchorIds.selectionEdgeIds,
      ),
    [selectionAnchorIds.selectionEdgeIds],
  )
  const selectionAnchorIdsSnapshot = React.useMemo(
    () => ({
      selectionNodeIds: normalizeStringArrayForSignature(selectionAnchorIds.selectionNodeIds),
      selectionEdgeIds: normalizeStringArrayForSignature(selectionAnchorIds.selectionEdgeIds),
    }),
    [selectionEdgeIdsSignature, selectionNodeIdsSignature],
  )

  const selectionNeighborhoodActive =
    graphDataTableViewMode === 'selectionNeighborhood'
    && (
      selectionAnchorIdsSnapshot.selectionNodeIds.length > 0
      || selectionAnchorIdsSnapshot.selectionEdgeIds.length > 0
    )

  const selectionSemanticKey = React.useMemo(() => {
    return hashSignatureParts([
      'bottom-panel-curator-selection-neighborhood',
      graphDataTableViewMode,
      selectionNeighborhoodActive ? selectionNodeIdsSignature : '',
      selectionNeighborhoodActive ? selectionEdgeIdsSignature : '',
    ])
  }, [
    graphDataTableViewMode,
    selectionEdgeIdsSignature,
    selectionNodeIdsSignature,
    selectionNeighborhoodActive,
  ])

  const selectionNeighborhoodMembership = React.useMemo(() => {
    if (!selectionNeighborhoodActive) return null
    return readSelectionSubgraphMembershipForAnchorIds(graphData, selectionAnchorIdsSnapshot)
  }, [graphData, selectionAnchorIdsSnapshot, selectionNeighborhoodActive])

  const sampleGraphData = selectionNeighborhoodMembership?.subgraph ?? graphData
  const sampleNodes = sampleGraphData.nodes
  const sampleEdges = sampleGraphData.edges
  const sampleGraphSemanticKey = React.useMemo(() => {
    return buildScopedGraphSemanticKey('bottom-panel-curator-selection-sample-graph', {
      graphData: sampleGraphData,
      graphRevision: graphDataRevision,
      graphSemanticKey: selectionSemanticKey,
    })
  }, [graphDataRevision, sampleGraphData, selectionSemanticKey])

  return {
    graphData,
    graphDataSemanticKey,
    selectionAnchorIds: selectionAnchorIdsSnapshot,
    selectionSemanticKey,
    selectionNeighborhoodActive,
    selectionNeighborhoodMembership,
    sampleGraphData,
    sampleNodes,
    sampleEdges,
    sampleGraphSemanticKey,
  }
}
