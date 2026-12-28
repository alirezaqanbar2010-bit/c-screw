import React, { useEffect, useMemo, useRef, useState } from 'react'
import { format } from 'date-fns'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'

import { gameById } from '../../../shared/screw/games'
import { usePlayer } from '../../../shared/screw/player'
import { FloatingWindow } from '../../../shared/screw/windows/FloatingWindow'

import { firstOpen, panels } from './registry'
import type { OverlayApi, PanelId } from './types'

type Props = {
  open: boolean
  /** A panel to bring up, asked for from outside, such as by a notification. */
  request: { panel: PanelId } | null
  gameId: string
  seconds: number
  onClose: () => void
  onCapture: () => void
  onExit: () => void
}

/** The Screw overlay: a dimmed game, windows to arrange over it, and the dock. */
export function Overlay({ open, request, gameId, seconds, onClose, onCapture, onExit }: Props) {
  const { overlay, unread } = usePlayer()
  const reduced = useReducedMotion()
  const [stack, setStack] = useState<PanelId[]>(firstOpen)
  const [pinned, setPinned] = useState<PanelId[]>([])
  const [friendId, setFriendId] = useState('aliagha')
  const root = useRef<HTMLDivElement>(null)
  const front = stack[stack.length - 1]

  const openPanel = (id: PanelId) => setStack((all) => [...all.filter((other) => other !== id), id])
  const closePanel = (id: PanelId) => {
    setStack((all) => all.filter((other) => other !== id))
    setPinned((all) => all.filter((other) => other !== id))
  }

  useEffect(() => {
    if (!request) return
    openPanel(request.panel)
    if (request.panel === 'chat') setFriendId('aliagha')
  }, [request])
  useEffect(() => {
    if (open) root.current?.focus({ preventScroll: true })
  }, [open])

  const api = useMemo<OverlayApi>(
    () => ({ gameId, seconds, openPanel, capture: onCapture, friendId, setFriendId }),
    [gameId, seconds, onCapture, friendId],
  )
  const waiting = Object.values(unread).reduce((sum, count) => sum + count, 0)
  const fade = { duration: reduced ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] }
  return (
    <div ref={root} tabIndex={-1} role="region" aria-label="Screw overlay" className="pointer-events-none absolute inset-0 z-30 focus-visible:outline-none">
      <AnimatePresence initial={false}>
        {open && (
          <motion.div key="chrome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={fade} className="pointer-events-auto absolute inset-0">
            <div className="absolute inset-0 bg-black" style={{ opacity: overlay.dim / 100 }} />
            <Header title={gameById(gameId).title} seconds={seconds} shortcut={overlay.shortcut} onClose={onClose} onExit={onExit} />
            <nav aria-label="Overlay panels" className="absolute inset-x-0 bottom-3 flex justify-center gap-1 sm:gap-1.5">
              {panels.map(
                ({ id, label, icon: Icon }) =>
                  Icon && (
                    <button
                      key={id}
                      type="button"
                      aria-label={label}
                      title={label}
                      aria-pressed={stack.includes(id)}
                      onClick={() => (id === front || (stack.includes(id) && window.innerWidth >= 640) ? closePanel(id) : openPanel(id))}
                      className={`relative flex size-10 items-center justify-center rounded-xs transition-colors duration-150 ${
                        stack.includes(id) ? 'bg-accent-strong text-bright hover:bg-accent' : 'bg-panel text-body hover:bg-panel-hover hover:text-bright'
                      }`}
                    >
                      <Icon className="size-[18px]" />
                      {id === 'chat' && waiting > 0 && (
                        <span aria-label={`${waiting} unread`} className="absolute -right-1 -top-1 rounded-xs bg-ingame px-1 text-[11px] font-bold leading-4 text-chrome">
                          {waiting}
                        </span>
                      )}
                    </button>
                  ),
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-16 top-24">
        <AnimatePresence initial={false}>
          {panels
            .filter(({ id }) => stack.includes(id) && (open || pinned.includes(id)))
            .map(({ id, label, box, Component }) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={fade}
                style={{ zIndex: stack.indexOf(id) + 1 }}
                onPointerDownCapture={() => id !== front && openPanel(id)}
                className={`pointer-events-none absolute inset-0 ${open ? '' : '[&_*]:!pointer-events-none'}`}
              >
                <FloatingWindow
                  title={label}
                  box={box}
                  front={open && id === front}
                  opacity={open ? overlay.panelOpacity / 100 : 0.8}
                  pinned={pinned.includes(id)}
                  onPin={() => setPinned((all) => (all.includes(id) ? all.filter((other) => other !== id) : [...all, id]))}
                  onClose={() => closePanel(id)}
                >
                  <Component api={api} />
                </FloatingWindow>
              </motion.div>
            ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

function Header({ title, seconds, shortcut, onClose, onExit }: { title: string; seconds: number; shortcut: string; onClose: () => void; onExit: () => void }) {
  const now = new Date()
  const minutes = Math.floor(seconds / 60)
  return (
    <header className="relative grid grid-cols-[1fr_auto] items-start gap-4 px-3 pt-2.5 sm:grid-cols-[1fr_auto_1fr] sm:px-6">
      <div className="flex gap-4">
        <div className="text-xs leading-snug text-body">
          <p className="text-lg font-bold leading-tight text-bright">{format(now, 'p')}</p>
          <p>{format(now, 'EEE, MMMM d')}</p>
          <p>{minutes < 1 ? 'Session just started' : `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} this session`}</p>
        </div>
        <button type="button" onClick={onExit} className="h-8 self-center whitespace-nowrap rounded-xs bg-panel-raised px-3 text-xs font-medium text-body hover:bg-danger hover:text-chrome">
          Exit game
        </button>
      </div>
      <h1 className="hidden max-w-md truncate pt-3 text-3xl font-extrabold text-bright sm:block">{title}</h1>
      <button type="button" onClick={onClose} className="group flex items-center gap-3 justify-self-end text-right">
        <span className="hidden leading-tight sm:block">
          <span className="block font-bold text-bright">Back to game</span>
          <span className="text-xs text-body">({shortcut})</span>
        </span>
        <span className="flex size-10 items-center justify-center bg-panel-raised text-bright group-hover:bg-panel-hover">
          <X aria-label="Back to game" className="size-6" />
        </span>
      </button>
    </header>
  )
}
