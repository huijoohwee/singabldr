import React from 'react'
import { UI_THEME_TOKENS } from '@/lib/ui/theme-tokens'
import { buildMarkdownSidebarTitleClassName } from './markdownSidebarText'

export type MarkdownSidebarSectionProps = {
  ariaLabel: string
  title: string
  uiPanelTextFontClass: string
  uiPanelMicroLabelTextSizeClass?: string
  uiPanelKeyValueTextSizeClass?: string
  menuAriaLabel?: string
  menuItems?: React.ReactNode
  children: React.ReactNode
}

export function MarkdownSidebarSection(props: MarkdownSidebarSectionProps) {
  const {
    ariaLabel,
    title,
    uiPanelTextFontClass,
    uiPanelMicroLabelTextSizeClass,
    uiPanelKeyValueTextSizeClass,
    children,
  } = props

  const headerLabelClassName = buildMarkdownSidebarTitleClassName({
    uiPanelTextFontClass,
    uiPanelMicroLabelTextSizeClass,
    uiPanelKeyValueTextSizeClass,
    textColorClassName: UI_THEME_TOKENS.text.tertiary,
  })

  return (
    <section className={`border-b ${UI_THEME_TOKENS.panel.border}`} aria-label={ariaLabel}>
      <header className={`px-2 py-1 ${UI_THEME_TOKENS.panel.bg}`}>
        <section className="flex items-center justify-between gap-2" aria-label={`${title} header`}>
          <h3 className={headerLabelClassName}>{title}</h3>
        </section>
      </header>
      {children}
    </section>
  )
}
