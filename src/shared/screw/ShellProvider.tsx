import React, { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'

import { ShellContext, type Downloads, type OpenWindow, type ShellContextValue, type Status } from './context'
import { Desktop } from './Desktop'
import { PlayerProvider } from './player'
import type { RouteEntry, RouteId } from './routes'
import { WindowLayer } from './windows/WindowLayer'

type Props = {
  initialRoute: RouteId
  status?: Status
  downloads?: Downloads['state']
  children: ReactNode | ((current: RouteEntry) => ReactNode)
}

/** Holds the launcher's state and draws open windows over whichever page is showing. */
export function ShellProvider({
  initialRoute,
  status: startStatus = 'online',
  downloads: startDownloads = 'paused',
  children,
}: Props) {
  const [history, setHistory] = useState<{ entries: RouteEntry[]; index: number }>({
    entries: [{ route: initialRoute, params: {} }],
    index: 0,
  })
  const [reloadKey, setReloadKey] = useState(0)
  const [windows, setWindows] = useState<OpenWindow[]>([])
  const [status, setStatus] = useState<Status>(startStatus)
  const [downloads, setAllDownloads] = useState<Downloads>({
    state: startDownloads,
    queue: startDownloads === 'idle' ? [] : ['goals'],
    progress: 3,
  })
  const [hidden, setHidden] = useState(false)

  useEffect(() => setStatus(startStatus), [startStatus])
  useEffect(
    () =>
      setAllDownloads((d) => ({
        ...d,
        state: startDownloads,
        queue: startDownloads === 'idle' ? [] : d.queue.length ? d.queue : ['goals'],
      })),
    [startDownloads],
  )
  const [installed, setInstalled] = useState(['locks', 'bloons', 'rumble', 'spacewar', 'stumble'])
  const updating = downloads.state === 'updating'
  const downloading = downloads.queue[0]

  useEffect(() => {
    if (!updating) return
    const timer = window.setInterval(() => setAllDownloads((d) => ({ ...d, progress: d.progress + 1 })), 900)
    return () => window.clearInterval(timer)
  }, [updating])
  useEffect(() => {
    if (downloads.progress < 100 || !downloading) return
    setInstalled((all) => (all.includes(downloading) ? all : [...all, downloading]))
    setAllDownloads(({ queue }) => ({ state: queue.length > 1 ? 'updating' : 'idle', queue: queue.slice(1), progress: 0 }))
  }, [downloads.progress, downloading])

  const install = useCallback<ShellContextValue['install']>((gameId) => {
    setAllDownloads((d) => {
      const rest = d.queue.filter((id) => id !== gameId)
      return { state: 'updating', queue: [gameId, ...rest], progress: d.queue[0] === gameId ? d.progress : 0 }
    })
  }, [])

  const navigate = useCallback<ShellContextValue['navigate']>((route, params = {}) => {
    setHistory(({ entries, index }) => {
      const here = entries[index]
      if (here.route === route && JSON.stringify(here.params) === JSON.stringify(params)) return { entries, index }
      return { entries: [...entries.slice(0, index + 1), { route, params }], index: index + 1 }
    })
  }, [])
  const step = useCallback((by: number) => {
    setHistory(({ entries, index }) => ({
      entries,
      index: Math.min(entries.length - 1, Math.max(0, index + by)),
    }))
  }, [])
  const openWindow = useCallback<ShellContextValue['openWindow']>((id, data) => {
    setWindows((open) => {
      const existing = open.find((w) => w.id === id)
      return [...open.filter((w) => w.id !== id), { id, data: data ?? existing?.data ?? {} }]
    })
  }, [])
  const closeWindow = useCallback<ShellContextValue['closeWindow']>((id) => {
    setWindows((open) => open.filter((w) => w.id !== id))
  }, [])

  const current = history.entries[history.index]
  const value = useMemo<ShellContextValue>(
    () => ({
      current,
      navigate,
      back: () => step(-1),
      forward: () => step(1),
      canGoBack: history.index > 0,
      canGoForward: history.index < history.entries.length - 1,
      reloadKey,
      reload: () => setReloadKey((k) => k + 1),
      windows,
      openWindow,
      closeWindow,
      status,
      setStatus,
      downloads,
      setDownloads: (change) => setAllDownloads((d) => ({ ...d, ...change })),
      installed,
      install,
      uninstall: (gameId) => setInstalled((all) => all.filter((id) => id !== gameId)),
      hidden,
      setHidden,
    }),
    [current, history, reloadKey, windows, status, downloads, installed, install, hidden, navigate, step, openWindow, closeWindow],
  )

  return (
    <PlayerProvider>
    <ShellContext.Provider value={value}>
      <div className="relative h-screen w-full overflow-hidden bg-chrome font-sans text-body">
        {typeof children === 'function' ? children(current) : children}
        {current.route !== 'in-game' && <WindowLayer />}
        {hidden && <Desktop />}
      </div>
    </ShellContext.Provider>
    </PlayerProvider>
  )
}
