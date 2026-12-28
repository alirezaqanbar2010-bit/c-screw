import React, { type ReactElement } from 'react'

import InGame from '../ckER7y3mJgWVuh646eDUFM.screen'
import EmptyPage from '../pu7We2yWWpGThFUxvWmbqH.screen'
import { DownloadsScreen } from '../shared/screw/screens/DownloadsScreen'
import { LibraryGameScreen } from '../shared/screw/screens/LibraryGameScreen'
import { LibraryScreen } from '../shared/screw/screens/LibraryScreen'
import { StoreScreen } from '../shared/screw/screens/StoreScreen'
import { ShellProvider } from '../shared/screw/ShellProvider'
import type { Downloads, Status } from '../shared/screw/context'
import type { RouteId, RouteParams } from '../shared/screw/routes'

/** The launcher window's size. */
export const viewport = { width: 1365, height: 717 }

export const args = {
  status: 'online',
  downloads: 'paused',
}

export const argTypes = {
  status: { control: 'select', options: ['online', 'away', 'invisible', 'offline'] },
  downloads: { control: 'radio', options: ['idle', 'paused', 'updating'] },
}

type Page = { screen: string; render: (params: RouteParams) => ReactElement }

/**
 * Each route's screen. To add a page: import its screen above, then add
 * `'library-game': { screen: '<screenId>', render: ({ gameId }) => <Game gameId={gameId} /> }`.
 * The screen wraps itself in <Shell route="…"> and moves with useShell().navigate.
 * A route with no entry shows the Empty Page.
 */
const pages: Partial<Record<RouteId, Page>> = {
  store: { screen: 'store', render: () => <StoreScreen /> },
  library: { screen: 'library', render: () => <LibraryScreen /> },
  'library-game': { screen: 'library-game', render: ({ gameId }) => <LibraryGameScreen gameId={gameId ?? 'locks'} /> },
  downloads: { screen: 'downloads', render: () => <DownloadsScreen /> },
  'in-game': {
    screen: 'ckER7y3mJgWVuh646eDUFM',
    render: ({ gameId }) => <InGame state="playing" gameId={gameId ?? 'locks'} />,
  },
}

type Props = Partial<typeof args> & { start?: string }

export default function Screw(props: Props) {
  const { status, downloads, start } = { ...args, ...props }
  const startRoute = (Object.keys(pages) as RouteId[]).find((route) => pages[route]?.screen === start)
  return (
    <ShellProvider
      initialRoute={startRoute ?? 'store'}
      status={status as Status}
      downloads={downloads as Downloads['state']}
    >
      {({ route, params }) => pages[route]?.render(params) ?? <EmptyPage page={route} />}
    </ShellProvider>
  )
}
