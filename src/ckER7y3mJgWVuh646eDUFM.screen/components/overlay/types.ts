import type { ComponentType } from 'react'
import type { LucideIcon } from 'lucide-react'

import type { Box } from '../../../shared/screw/windows/FloatingWindow'

export type PanelId =
  | 'overview'
  | 'achievements'
  | 'notes'
  | 'guides'
  | 'chat'
  | 'screenshots'
  | 'friends'
  | 'settings'
  | 'profile'
  | 'add-friend'

/** What the overlay hands every panel. */
export type OverlayApi = {
  gameId: string
  /** Seconds since the game was launched. */
  seconds: number
  openPanel: (id: PanelId) => void
  capture: () => void
  /** The friend the chat and profile panels show. */
  friendId: string
  setFriendId: (id: string) => void
}

export type PanelProps = { api: OverlayApi }

export type PanelEntry = {
  id: PanelId
  label: string
  /** Its button in the dock. One without is only opened from another panel. */
  icon?: LucideIcon
  box: Box
  Component: ComponentType<PanelProps>
}
