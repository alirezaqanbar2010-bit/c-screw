import React, { useContext, type ReactNode } from 'react'

import { BottomBar } from './BottomBar'
import { ShellContext } from './context'
import { MainNav } from './MainNav'
import type { RouteId } from './routes'
import { ShellProvider } from './ShellProvider'
import { TopBar } from './TopBar'

type Props = {
  /** The page being drawn: picks the lit tab and the address. */
  route: RouteId
  /** Overrides the route's address, e.g. for one friend's profile. */
  url?: string
  children?: ReactNode
}

/**
 * The launcher window around a page. A screen wraps its content in this; the
 * content scrolls in the space between the header and the bottom bar, and
 * `h-full` inside it fills that space for pages that scroll their own panes.
 */
export function Shell(props: Props) {
  const shell = useContext(ShellContext)
  // Opened on its own, outside the design, a screen still gets working chrome.
  if (!shell) {
    return (
      <ShellProvider initialRoute={props.route}>
        <Shell {...props} />
      </ShellProvider>
    )
  }
  return (
    <div className="flex h-full flex-col">
      <header className="shrink-0 border-b border-chrome-line bg-chrome">
        <TopBar />
        <MainNav route={props.route} url={props.url} />
      </header>
      <main key={shell.reloadKey} className="min-h-0 flex-1 overflow-y-auto">
        {props.children}
      </main>
      <BottomBar />
    </div>
  )
}
