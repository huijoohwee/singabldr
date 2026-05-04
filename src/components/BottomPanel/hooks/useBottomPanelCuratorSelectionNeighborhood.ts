import React from 'react'
import type { GraphData, GraphNode, GraphEdge } from '@/lib/graph/types'
import { readSelectionSubgraphMembershipForAnchorIds } from '@/lib/graph/file'
import { useSelectionAnchorIds } from '@/components/GraphCanvas/highlight'
import { buildScopedGraphSemanticKey } from '@/lib/graph/semanticKey'
import {
  hashSignatureParts,
  hashStringArraySignature,
} from '@/lib/hash/signature'
import { useStableStringArray } from '@/lib/hash/useStableStringArray'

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
  const selectionInputNodeIdsState = useStableStringArray(
    'bottom-panel-curator-selection-input-node-ids',
    selectedNodeIds,
  )
  const selectionInputEdgeIdsState = useStableStringArray(
    'bottom-panel-curator-selection-input-edge-ids',
    selectedEdgeIds,
  )
  const selectionAnchorIds = useSelectionAnchorIds({
    selectedNodeId,
    selectedEdgeId,
    selectedNodeIds: selectionInputNodeIdsState.value,
    selectedEdgeIds: selectionInputEdgeIdsState.value,
  })
  const currentGraphData = React.useMemo<GraphData>(() => ({ type: 'Graph', nodes, edges }), [edges, nodes])
  const fallbackBaseGraphIdentityKey = React.useMemo(() => {
    if (graphDataRevision > 0) return ''
    return hashSignatureParts([
      'bottom-panel-curator-selection-base-graph',
      hashStringArraySignature(nodes.map(node => String(node.id || ''))),
      hashStringArraySignature(edges.map(edge => String(edge.id || ''))),
    ])
  }, [
    edges,
    graphDataRevision,
    nodes,
  ])
  const graphDataSemanticKey = React.useMemo(() => {
    return buildScopedGraphSemanticKey('bottom-panel-curator-selection-base-graph', {
      graphData: currentGraphData,
      graphRevision: graphDataRevision,
      graphSemanticKey: fallbackBaseGraphIdentityKey,
    })
  }, [currentGraphData, fallbackBaseGraphIdentityKey, graphDataRevision])
  const graphDataSnapshotRef = React.useRef<StableGraphSnapshot | null>(null)
  if (!graphDataSnapshotRef.current || graphDataSnapshotRef.current.semanticKey !== graphDataSemanticKey) {
    graphDataSnapshotRef.current = {
      semanticKey: graphDataSemanticKey,
      value: currentGraphData,
    }
  }
  const graphData = graphDataSnapshotRef.current.value
  const selectionNodeIdsState = useStableStringArray(
    'bottom-panel-curator-selection-node-ids',
    selectionAnchorIds.selectionNodeIds,
  )
  const selectionEdgeIdsState = useStableStringArray(
    'bottom-panel-curator-selection-edge-ids',
    selectionAnchorIds.selectionEdgeIds,
  )
  const selectionAnchorIdsSnapshot = React.useMemo(
    () => ({
      selectionNodeIds: selectionNodeIdsState.value,
      selectionEdgeIds: selectionEdgeIdsState.value,
    }),
    [selectionEdgeIdsState.signature, selectionNodeIdsState.signature],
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
      selectionNeighborhoodActive ? selectionNodeIdsState.signature : '',
      selectionNeighborhoodActive ? selectionEdgeIdsState.signature : '',
    ])
  }, [
    graphDataTableViewMode,
    selectionEdgeIdsState.signature,
    selectionNodeIdsState.signature,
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

type StableGraphSnapshot = {
  semanticKey: string
  value: GraphData
}
