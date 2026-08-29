import type { ReactNode } from 'react'

interface MobileLayoutProps {
  children: ReactNode
  /** Extra classes for background, spacing, etc. Merged onto the root frame. */
  className?: string
  /**
   * Use a fixed-height flex column with internal scrolling (e.g. a chat screen
   * with its own scroll area and sticky footer) instead of a naturally
   * growing, page-scrolling layout.
   */
  fullHeight?: boolean
  /** Reserve top safe-area space (status bar / notch). Disable when a child manages its own top inset. */
  safeTop?: boolean
  /** Reserve bottom safe-area space (home indicator). Disable when a child manages its own bottom inset. */
  safeBottom?: boolean
}

/**
 * Standard mobile page frame: centers content in a phone-width column,
 * applies the app's standard iOS/Android safe-area insets/margins, and
 * clips horizontal overflow. Use for every top-level page/screen.
 */
export default function MobileLayout({
  children,
  className = '',
  fullHeight = false,
  safeTop = true,
  safeBottom = true,
}: MobileLayoutProps) {
  const classes = [
    'pl-safe pr-safe mx-auto flex w-full max-w-md flex-col overflow-x-hidden',
    fullHeight ? 'h-svh overflow-hidden' : 'min-h-svh',
    safeTop && 'pt-safe',
    safeBottom && 'pb-safe',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <div className={classes}>{children}</div>
}
