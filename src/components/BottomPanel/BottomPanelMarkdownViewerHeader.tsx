import React from 'react'
import {
  ArrowLeftRight,
  Bold,
  Check,
  ChevronDown,
  Columns,
  Edit3,
  Eye,
  FileDown,
  FileText,
  FilePlus,
  FolderOpen,
  FolderPlus,
  Heading2,
  Italic,
  Link,
  LayoutGrid,
  LayoutPanelTop,
  List,
  ListOrdered,
  Maximize2,
  MonitorPlay,
  Quote,
  RefreshCw,
  Save,
  Strikethrough,
  Code,
  WrapText,
} from 'lucide-react'
import IconButton from '@/components/IconButton'
import { uiPrimaryIconActiveClassName, uiPrimaryIconInactiveClassName } from '@/features/graph-data-table/ui/GraphDataTableToolbarStyles'
import { emitMarkdownPanelMetric } from '@/features/metrics/uiMetrics'
import { useGraphStore } from '@/hooks/useGraphStore'

import { UI_THEME_TOKENS } from '@/lib/ui/theme-tokens'
import type { MarkdownFormatAction } from 'grph-shared/markdown/formatting'
import type { MarkdownSourceFilesPanelIntegration } from '@/features/markdown/ui/MarkdownSourceFilesPanel'

export type ViewerHeaderRowProps = {
  uiPanelKeyValueTextSizeClass: string
  uiPanelTextFontClass: string
  viewerTitle: string
  editorTitle?: string
  iconSizeClass: string
  uiIconStrokeWidth: number
  markdownTextHighlight: boolean
  setMarkdownTextHighlight: (next: boolean) => void
  markdownLayoutMode: 'split' | 'editor' | 'viewer' | 'presentation' | 'slides-gallery'
  setMarkdownLayoutMode: (mode: 'split' | 'editor' | 'viewer' | 'presentation' | 'slides-gallery') => void
  setMarkdownPresentationMode?: (next: boolean) => void
  markdownWordWrap: boolean
  setMarkdownWordWrap: (next: boolean) => void
  wordWrapToggleTitle: string
  wordWrapOnTooltip: string
  wordWrapOffTooltip: string
  annotateDisplayMode: 'inline' | 'beside' | 'render'
  setAnnotateDisplayMode: (mode: 'inline' | 'beside' | 'render') => void
  markdownPreviewPrevButtonLabel: string
  markdownPreviewNextButtonLabel: string
  textHighlightToggleTitle: string
  textHighlightOnTooltip: string
  textHighlightOffTooltip: string
  applyButtonLabel: string
  applyButtonTitle: string
  onApplyMarkdown: () => void
  onSaveRequested?: () => void
  onSaveAsRequested?: () => void
  onFullscreenToggleRequested: () => void
  fullscreenToggleTitle: string
  fullscreenToggleTooltip: string
  editToggleTitle: string
  isEditing: boolean
  onToggleEdit: () => void
  onFormatAction?: (action: MarkdownFormatAction) => void
  onExpandAll?: () => void
  onCollapseAll?: () => void
  allCollapsed?: boolean
  showSidebar?: boolean
  onToggleSidebar?: () => void
  sourceFilesPanelIntegration?: MarkdownSourceFilesPanelIntegration
}

export function ViewerHeaderRow(props: ViewerHeaderRowProps) {
  const {
    uiPanelKeyValueTextSizeClass,
    uiPanelTextFontClass,
    iconSizeClass,
    uiIconStrokeWidth,
    markdownTextHighlight,
    setMarkdownTextHighlight,
    markdownLayoutMode,
    setMarkdownLayoutMode,
    setMarkdownPresentationMode,
    markdownWordWrap,
    setMarkdownWordWrap,
    wordWrapToggleTitle,
    wordWrapOnTooltip,
    wordWrapOffTooltip,
    annotateDisplayMode,
    setAnnotateDisplayMode,
    textHighlightToggleTitle,
    textHighlightOnTooltip,
    textHighlightOffTooltip,
    applyButtonTitle,
    onApplyMarkdown,
    onSaveRequested,
    onSaveAsRequested,
    onFullscreenToggleRequested,
    fullscreenToggleTitle,
    fullscreenToggleTooltip,
    editToggleTitle,
    isEditing,
    onToggleEdit,
    onFormatAction,
    onExpandAll,
    onCollapseAll,
    allCollapsed,
    showSidebar,
    onToggleSidebar,
    sourceFilesPanelIntegration,
  } = props

  const frontmatterModeEnabled = useGraphStore(s => s.frontmatterModeEnabled || false)
  const setFrontmatterModeEnabled = useGraphStore(s => s.setFrontmatterModeEnabled)
  const markdownDocumentText = useGraphStore(s => s.markdownDocumentText)

  const hasTopFrontmatter = React.useMemo(() => {
    const raw = String(markdownDocumentText || '')
    if (!raw.trim()) return false
    const firstLine = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n')[0]
    return String(firstLine || '').trim() === '---'
  }, [markdownDocumentText])

  React.useEffect(() => {
    if (props.annotateDisplayMode !== 'render') return
    if (frontmatterModeEnabled) return
    if (!hasTopFrontmatter) return
    setFrontmatterModeEnabled(true)
  }, [frontmatterModeEnabled, hasTopFrontmatter, props.annotateDisplayMode, setFrontmatterModeEnabled])

  const editorIconProps = ({ title: props.editorTitle || 'Markdown Editor' } as unknown) as Record<string, unknown>

  const formatButtonClassName = React.useMemo(() => {
    const base = 'p-1.5 rounded-sm transition-colors'
    if (isEditing) return `${base} ${UI_THEME_TOKENS.button.text} ${UI_THEME_TOKENS.button.hoverBg}`
    return `${base} ${UI_THEME_TOKENS.button.disabledText} opacity-70 cursor-not-allowed`
  }, [isEditing])

  return (
    <section className={['flex items-center justify-between gap-2', uiPanelKeyValueTextSizeClass, uiPanelTextFontClass].join(' ')}>
      <div className="flex items-center gap-2 min-w-0">
        <div className={`flex items-center gap-1.5 ${UI_THEME_TOKENS.text.secondary} select-none`}>
          {onToggleSidebar && (
            <IconButton
              className={`p-0.5 rounded-sm hover:bg-gray-200 dark:hover:bg-gray-700 ${showSidebar ? 'bg-gray-200 dark:bg-gray-700' : ''}`}
              onClick={onToggleSidebar}
              title={showSidebar ? 'Close Sidebar' : 'Open Sidebar'}
            >
              <LayoutPanelTop className="w-3.5 h-3.5 rotate-90" strokeWidth={1.5} />
            </IconButton>
          )}
          <Edit3 className="w-4 h-4" strokeWidth={1.5} {...(editorIconProps as any)} />
        </div>
      </div>
      <nav className="flex items-center gap-1 flex-wrap justify-end" aria-label="Markdown Toolbar">
        {onFormatAction ? (
          <menu className={`flex items-center mr-1 ${UI_THEME_TOKENS.badge.chip} p-0.5 list-none m-0`} aria-label="Formatting">
            <li className="list-none">
              <button type="button" className={formatButtonClassName} title="Bold" aria-label="Bold" aria-disabled={!isEditing} disabled={!isEditing} onClick={() => isEditing && onFormatAction('bold')}>
                <Bold className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </li>
            <li className="list-none">
              <button type="button" className={formatButtonClassName} title="Italic" aria-label="Italic" aria-disabled={!isEditing} disabled={!isEditing} onClick={() => isEditing && onFormatAction('italic')}>
                <Italic className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </li>
            <li className="list-none">
              <button type="button" className={formatButtonClassName} title="Strike" aria-label="Strikethrough" aria-disabled={!isEditing} disabled={!isEditing} onClick={() => isEditing && onFormatAction('strike')}>
                <Strikethrough className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </li>
            <li className="list-none">
              <button type="button" className={formatButtonClassName} title="Inline code" aria-label="Inline code" aria-disabled={!isEditing} disabled={!isEditing} onClick={() => isEditing && onFormatAction('inlineCode')}>
                <Code className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </li>
            <li className="list-none">
              <button type="button" className={formatButtonClassName} title="Link" aria-label="Link" aria-disabled={!isEditing} disabled={!isEditing} onClick={() => isEditing && onFormatAction('link')}>
                <Link className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </li>
            <li className="list-none">
              <button type="button" className={formatButtonClassName} title="Heading" aria-label="Heading" aria-disabled={!isEditing} disabled={!isEditing} onClick={() => isEditing && onFormatAction('heading2')}>
                <Heading2 className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </li>
            <li className="list-none">
              <button type="button" className={formatButtonClassName} title="Bulleted list" aria-label="Bulleted list" aria-disabled={!isEditing} disabled={!isEditing} onClick={() => isEditing && onFormatAction('bulletList')}>
                <List className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </li>
            <li className="list-none">
              <button type="button" className={formatButtonClassName} title="Numbered list" aria-label="Numbered list" aria-disabled={!isEditing} disabled={!isEditing} onClick={() => isEditing && onFormatAction('numberedList')}>
                <ListOrdered className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </li>
            <li className="list-none">
              <button type="button" className={formatButtonClassName} title="Quote" aria-label="Quote" aria-disabled={!isEditing} disabled={!isEditing} onClick={() => isEditing && onFormatAction('blockquote')}>
                <Quote className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </li>
          </menu>
        ) : null}
        <div className={`flex items-center mr-1 ${UI_THEME_TOKENS.badge.chip} p-0.5`}>
          <button
            type="button"
            name="annotate-display"
            value="beside"
            className={[
              'p-1.5 rounded-sm transition-colors',
              annotateDisplayMode === 'beside'
                ? `${UI_THEME_TOKENS.panel.bg} shadow-sm ${UI_THEME_TOKENS.button.activeText}`
                : `${UI_THEME_TOKENS.button.text} ${UI_THEME_TOKENS.button.hoverBg}`,
            ].join(' ')}
            aria-current={annotateDisplayMode === 'beside' ? 'true' : undefined}
            aria-label="Show annotations beside code"
            title="Beside"
            onClick={() => setAnnotateDisplayMode('beside')}
          >
            <Columns className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            name="annotate-display"
            value="inline"
            className={[
              'p-1.5 rounded-sm transition-colors',
              annotateDisplayMode === 'inline'
                ? `${UI_THEME_TOKENS.panel.bg} shadow-sm ${UI_THEME_TOKENS.button.activeText}`
                : `${UI_THEME_TOKENS.button.text} ${UI_THEME_TOKENS.button.hoverBg}`,
            ].join(' ')}
            aria-current={annotateDisplayMode === 'inline' ? 'true' : undefined}
            aria-label="Show annotations inline"
            title="Inline"
            onClick={() => setAnnotateDisplayMode('inline')}
          >
            <LayoutPanelTop className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            name="annotate-display"
            value="render"
            className={[
              'p-1.5 rounded-sm transition-colors',
              annotateDisplayMode === 'render'
                ? `${UI_THEME_TOKENS.panel.bg} shadow-sm ${UI_THEME_TOKENS.button.activeText}`
                : `${UI_THEME_TOKENS.button.text} ${UI_THEME_TOKENS.button.hoverBg}`,
            ].join(' ')}
            aria-current={annotateDisplayMode === 'render' ? 'true' : undefined}
            aria-label="Render code block output"
            title="Render"
            onClick={() => {
              setAnnotateDisplayMode('render')
              try {
                if (useGraphStore.getState().frontmatterModeEnabled) return
                const raw = String(useGraphStore.getState().markdownDocumentText || '')
                const firstLine = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n')[0]
                if (String(firstLine || '').trim() === '---') {
                  setFrontmatterModeEnabled(true)
                }
              } catch {
                void 0
              }
            }}
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
        {sourceFilesPanelIntegration ? (
          <menu className="flex items-center mr-1 rounded px-1.5 py-0.5 bg-black/5 dark:bg-white/5 p-0.5 list-none m-0" aria-label="Source Files actions">
            <li className="list-none">
              <button
                type="button"
                className={`p-0.5 rounded-sm transition-colors ${UI_THEME_TOKENS.button.text} ${UI_THEME_TOKENS.button.hoverBg}`}
                aria-label="Open folder"
                title={
                  sourceFilesPanelIntegration.folderName
                    ? `Open folder (current: ${sourceFilesPanelIntegration.folderName})`
                    : 'Open folder'
                }
                onClick={() => void sourceFilesPanelIntegration.onOpenFolder()}
              >
                <FolderOpen className={sourceFilesPanelIntegration.iconClassName} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </li>
            {sourceFilesPanelIntegration.onRefreshFiles ? (
              <li className="list-none">
                <button
                  type="button"
                  className={`p-0.5 rounded-sm transition-colors ${UI_THEME_TOKENS.button.text} ${UI_THEME_TOKENS.button.hoverBg}`}
                  aria-label="Refresh files"
                  title="Refresh files"
                  onClick={() => void sourceFilesPanelIntegration.onRefreshFiles?.()}
                >
                  <RefreshCw className={sourceFilesPanelIntegration.iconClassName} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </li>
            ) : null}
            <li className="list-none">
              <button
                type="button"
                className={`p-0.5 rounded-sm transition-colors ${UI_THEME_TOKENS.button.text} ${UI_THEME_TOKENS.button.hoverBg}`}
                aria-label="New folder"
                title={
                  sourceFilesPanelIntegration.canWrite
                    ? 'New folder'
                    : sourceFilesPanelIntegration.accessMode
                      ? 'New folder (requires write support)'
                      : 'New folder'
                }
                disabled={!sourceFilesPanelIntegration.canWrite}
                aria-disabled={!sourceFilesPanelIntegration.canWrite}
                onClick={() => {
                  if (!sourceFilesPanelIntegration.canWrite || !sourceFilesPanelIntegration.onCreateFolder) return
                  void Promise.resolve(sourceFilesPanelIntegration.onCreateFolder(null))
                }}
              >
                <FolderPlus className={sourceFilesPanelIntegration.iconClassName} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </li>
            <li className="list-none">
              <button
                type="button"
                className={`p-0.5 rounded-sm transition-colors ${UI_THEME_TOKENS.button.text} ${UI_THEME_TOKENS.button.hoverBg}`}
                aria-label="New source file"
                title={
                  sourceFilesPanelIntegration.canWrite
                    ? 'New source file'
                    : sourceFilesPanelIntegration.accessMode
                      ? 'New source file (requires write support)'
                      : 'New source file'
                }
                disabled={!sourceFilesPanelIntegration.canWrite}
                aria-disabled={!sourceFilesPanelIntegration.canWrite}
                onClick={() => {
                  if (!sourceFilesPanelIntegration.canWrite || !sourceFilesPanelIntegration.onCreateFile) return
                  sourceFilesPanelIntegration.onCreateFile(null)
                }}
              >
                <FilePlus className={sourceFilesPanelIntegration.iconClassName} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </li>
          </menu>
        ) : null}
        <IconButton
          className={`App-toolbar__btn flex items-center justify-center ${UI_THEME_TOKENS.text.secondary}`}
          title={applyButtonTitle}
          tooltipContent={applyButtonTitle}
          disabled={!isEditing}
          onClick={() => {
            void onApplyMarkdown()
          }}
          showTooltip
        >
          <Check className={iconSizeClass} strokeWidth={uiIconStrokeWidth} />
        </IconButton>
        {onSaveRequested || onSaveAsRequested ? (
          <>
            <IconButton
              className={`App-toolbar__btn flex items-center justify-center ${UI_THEME_TOKENS.text.secondary}`}
              title="Save"
              tooltipContent="Save"
              onClick={() => onSaveRequested?.()}
              disabled={!isEditing || !onSaveRequested}
              showTooltip
            >
              <Save className={iconSizeClass} strokeWidth={uiIconStrokeWidth} />
            </IconButton>
            <IconButton
              className={`App-toolbar__btn flex items-center justify-center ${UI_THEME_TOKENS.text.secondary}`}
              title="Save As..."
              tooltipContent="Save As..."
              onClick={() => onSaveAsRequested?.()}
              disabled={!isEditing || !onSaveAsRequested}
              showTooltip
            >
              <FileDown className={iconSizeClass} strokeWidth={uiIconStrokeWidth} />
            </IconButton>
          </>
        ) : null}
        <IconButton
          className={`App-toolbar__btn flex items-center justify-center ${
            markdownTextHighlight ? uiPrimaryIconActiveClassName : uiPrimaryIconInactiveClassName
          }`}
          title={textHighlightToggleTitle}
          tooltipContent={markdownTextHighlight ? textHighlightOnTooltip : textHighlightOffTooltip}
          onClick={() => {
            const next = !markdownTextHighlight
            setMarkdownTextHighlight(next)
            emitMarkdownPanelMetric('markdownTextHighlightToggled', {
              enabled: next,
            })
          }}
          showTooltip
        >
          <MonitorPlay className={iconSizeClass} strokeWidth={uiIconStrokeWidth} />
        </IconButton>
        <IconButton
          className={`App-toolbar__btn flex items-center justify-center ${
            markdownWordWrap ? uiPrimaryIconActiveClassName : uiPrimaryIconInactiveClassName
          }`}
          title={wordWrapToggleTitle}
          tooltipContent={markdownWordWrap ? wordWrapOnTooltip : wordWrapOffTooltip}
          onClick={() => setMarkdownWordWrap(!markdownWordWrap)}
          showTooltip
        >
          <WrapText className={iconSizeClass} strokeWidth={uiIconStrokeWidth} />
        </IconButton>
        <IconButton
          className={`App-toolbar__btn flex items-center justify-center ${
            frontmatterModeEnabled ? uiPrimaryIconActiveClassName : uiPrimaryIconInactiveClassName
          }`}
          title={frontmatterModeEnabled ? 'Hide Frontmatter' : 'Show Frontmatter'}
          tooltipContent={frontmatterModeEnabled ? 'Hide Frontmatter' : 'Show Frontmatter'}
          onClick={() => setFrontmatterModeEnabled(!frontmatterModeEnabled)}
          showTooltip
        >
          <FileText className={iconSizeClass} strokeWidth={uiIconStrokeWidth} />
        </IconButton>
        {markdownLayoutMode !== 'presentation' && markdownLayoutMode !== 'slides-gallery' && (onExpandAll || onCollapseAll) && typeof allCollapsed === 'boolean' && (
          <IconButton
            className={`App-toolbar__btn flex items-center justify-center ${uiPrimaryIconInactiveClassName}`}
            title={allCollapsed ? 'Expand all sections' : 'Collapse all sections'}
            tooltipContent={allCollapsed ? 'Expand all sections' : 'Collapse all sections'}
            onClick={() => {
              if (allCollapsed) {
                onExpandAll?.()
              } else {
                onCollapseAll?.()
              }
            }}
            showTooltip
          >
            <ChevronDown
              className={`${iconSizeClass} transition-transform ${allCollapsed ? '' : 'rotate-180'}`}
              strokeWidth={uiIconStrokeWidth}
            />
          </IconButton>
        )}
        <IconButton
          className={`App-toolbar__btn flex items-center justify-center ${
            isEditing ? uiPrimaryIconActiveClassName : uiPrimaryIconInactiveClassName
          }`}
          title={editToggleTitle}
          tooltipContent={props.editorTitle || 'Markdown Editor'}
          onClick={onToggleEdit}
          showTooltip
        >
          <ArrowLeftRight className={iconSizeClass} strokeWidth={uiIconStrokeWidth} />
        </IconButton>
        <IconButton
          className={`App-toolbar__btn flex items-center justify-center ${
            markdownLayoutMode === 'presentation' ? uiPrimaryIconActiveClassName : uiPrimaryIconInactiveClassName
          }`}
          title="Markdown Presentation"
          tooltipContent="Markdown Presentation"
          onClick={() => {
            setMarkdownPresentationMode?.(false)
            setMarkdownLayoutMode('presentation')
          }}
          showTooltip
        >
          <LayoutPanelTop className={iconSizeClass} strokeWidth={uiIconStrokeWidth} />
        </IconButton>
        <IconButton
          className={`App-toolbar__btn flex items-center justify-center ${
            markdownLayoutMode === 'slides-gallery' ? uiPrimaryIconActiveClassName : uiPrimaryIconInactiveClassName
          }`}
          title="Gallery"
          tooltipContent="Gallery"
          onClick={() => {
            setMarkdownPresentationMode?.(false)
            setMarkdownLayoutMode('slides-gallery')
          }}
          showTooltip
        >
          <LayoutGrid className={iconSizeClass} strokeWidth={uiIconStrokeWidth} />
        </IconButton>
        <IconButton
          className={`App-toolbar__btn flex items-center justify-center ${uiPrimaryIconInactiveClassName}`}
          title={fullscreenToggleTitle}
          tooltipContent={fullscreenToggleTooltip}
          onClick={onFullscreenToggleRequested}
          showTooltip
        >
          <Maximize2 className={iconSizeClass} strokeWidth={uiIconStrokeWidth} />
        </IconButton>
      </nav>
    </section>
  )
}
