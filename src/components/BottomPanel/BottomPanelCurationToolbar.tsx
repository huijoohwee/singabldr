import React from 'react'
import type { BottomTab } from '@/features/bottom-panel/open'
import { UI_THEME_TOKENS } from '@/lib/ui/theme-tokens'

type BottomPanelCurationView = 'grid' | 'markdown'

type BottomPanelCurationToolbarProps = {
  tab: BottomTab
  bottomPanelCurationView: BottomPanelCurationView
  toggleButtonClassName: (isActive: boolean) => string
  openPanelTab: (tab: BottomTab) => void
  setBottomPanelCurationView: (view: BottomPanelCurationView) => void
  onValidateGraph: () => void
}

export default function BottomPanelCurationToolbar({
  tab,
  bottomPanelCurationView,
  toggleButtonClassName,
  openPanelTab,
  setBottomPanelCurationView,
  onValidateGraph,
}: BottomPanelCurationToolbarProps) {
  const isMarkdownActive = tab === 'curation' && bottomPanelCurationView === 'markdown'

  return (
    <div className="px-3 py-2 border-t border-gray-200">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className={toggleButtonClassName(tab === 'curation' && bottomPanelCurationView === 'grid')}
            onClick={() => {
              setBottomPanelCurationView('grid')
              openPanelTab('curation')
            }}
          >
            UI Editor
          </button>
          <button
            type="button"
            className={toggleButtonClassName(isMarkdownActive)}
            onClick={() => {
              setBottomPanelCurationView('markdown')
              openPanelTab('curation')
            }}
          >
            Markdown Section
          </button>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2 mb-0">
          <button
            type="button"
            className={`App-toolbar__btn text-xs ${UI_THEME_TOKENS.panel.headerBg} ${UI_THEME_TOKENS.text.secondary}`}
            onClick={onValidateGraph}
          >
            Validate Graph
          </button>
        </div>
      </div>
    </div>
  )
}
