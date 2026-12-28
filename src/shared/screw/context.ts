import { createContext, useContext } from 'react'

import type { RouteEntry, RouteId, RouteParams } from './routes'

/** Pop-up windows and dialogs. Each gets its component in windows/registry.tsx. */
export type WindowId =
  | 'friends-list'
  | 'chat'
  | 'add-friend'
  | 'change-account'
  | 'sign-out'
  | 'exit'
  | 'settings'
  | 'check-updates'
  | 'restore-backup'
  | 'account-details'
  | 'store-preferences'
  | 'wallet'
  | 'add-game'
  | 'activate-product'
  | 'whats-new'
  | 'support'
  | 'about'

export type WindowData = Record<string, string>

export type OpenWindow = { id: WindowId; data: WindowData }

export type Status = 'online' | 'away' | 'invisible' | 'offline'

export type Downloads = {
  state: 'idle' | 'paused' | 'updating'
  /** Game ids, the one being updated first. */
  queue: string[]
  /** 0–100, drawn while updating. */
  progress: number
}

export type ShellContextValue = {
  current: RouteEntry
  navigate: (route: RouteId, params?: RouteParams) => void
  back: () => void
  forward: () => void
  canGoBack: boolean
  canGoForward: boolean
  /** Goes up on every reload; the page remounts with it. */
  reloadKey: number
  reload: () => void

  /** Open windows, back to front. Opening one already open brings it to the front. */
  windows: OpenWindow[]
  openWindow: (id: WindowId, data?: WindowData) => void
  closeWindow: (id: WindowId) => void

  status: Status
  setStatus: (status: Status) => void
  downloads: Downloads
  setDownloads: (change: Partial<Downloads>) => void
  /** Games ready to play. */
  installed: string[]
  /** Adds a game to the download queue and starts it. */
  install: (gameId: string) => void
  uninstall: (gameId: string) => void

  /** Minimised or closed to the taskbar. */
  hidden: boolean
  setHidden: (hidden: boolean) => void
}

export const ShellContext = createContext<ShellContextValue | null>(null)

export function useShell(): ShellContextValue {
  const shell = useContext(ShellContext)
  if (!shell) throw new Error('useShell needs a Shell or ShellProvider around it')
  return shell
}
