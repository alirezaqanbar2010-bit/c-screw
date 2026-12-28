import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import { useShell } from '../shared/screw/context'
import { friends } from '../shared/screw/friends'
import { gameById } from '../shared/screw/games'
import { isUnlocked, usePlayer } from '../shared/screw/player'
import { ShellBoundary } from '../shared/screw/ShellBoundary'

import { LockGame, type LockGameHandle } from './components/LockGame'
import { Overlay } from './components/overlay/Overlay'
import type { PanelId } from './components/overlay/types'

type Props = Partial<typeof args> & { onExit?: () => void }

/** A running game, full window, with the Screw overlay a shortcut away. */
export default function InGame(props: Props) {
  const { state, gameId, onExit } = { ...args, ...props }
  return (
    <ShellBoundary route="in-game">
      <Session key={gameId} gameId={gameId} startOpen={state === 'overlay'} onExit={onExit} />
    </ShellBoundary>
  )
}

export const args = {
  state: 'playing',
  gameId: 'locks',
}

export const argTypes = {
  state: { control: 'radio', options: ['playing', 'overlay'] },
  gameId: { control: 'select', options: ['locks', 'spacewar', 'bloons', 'rumble', 'stumble'] },
}

type Toast = { id: number; title: string; text: string; panel: PanelId }

function Session({ gameId, startOpen, onExit }: { gameId: string; startOpen: boolean; onExit?: () => void }) {
  const { navigate } = useShell()
  const { overlay: settings, statsOf, report, chats, receiveMessage, addScreenshot } = usePlayer()
  const [open, setOpen] = useState(startOpen)
  const [request, setRequest] = useState<{ panel: PanelId } | null>(null)
  const [seconds, setSeconds] = useState(0)
  const [toasts, setToasts] = useState<Toast[]>([])
  const root = useRef<HTMLDivElement>(null)
  const engine = useRef<LockGameHandle>(null)
  const game = gameById(gameId)
  const stats = statsOf(gameId)

  useEffect(() => setOpen(startOpen), [startOpen])

  const toast = useCallback((title: string, text: string, panel: PanelId) => {
    const id = nextToast++
    setToasts((all) => [...all.slice(-2), { id, title, text, panel }])
    window.setTimeout(() => setToasts((all) => all.filter((t) => t.id !== id)), 4500)
  }, [])

  const capture = useCallback(() => {
    const src = engine.current?.capture()
    if (src) addScreenshot(gameId, src)
    if (!src || settings.notifyScreenshots) {
      toast(src ? 'Screenshot saved' : 'Screenshot not saved', src ? 'It’s in this game’s screenshots.' : 'This browser blocked the capture.', 'screenshots')
    }
  }, [addScreenshot, gameId, settings.notifyScreenshots, toast])

  // The game keeps running, and the clock with it, while the overlay is open.
  useEffect(() => {
    const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => window.clearInterval(timer)
  }, [])
  useEffect(() => {
    if (seconds > 0 && seconds % 60 === 0) report(gameId, { minutes: 1 })
  }, [seconds, gameId, report])

  // A friend says something once per session, unless they already have.
  useEffect(() => {
    if (chats.aliagha?.some((message) => message.from === 'them')) return
    const timer = window.setTimeout(() => receiveMessage('aliagha', 'which lock are you on?'), 9000)
    return () => window.clearTimeout(timer)
  }, [chats, receiveMessage])

  const received = friends.map((friend) => (chats[friend.id] ?? []).filter((message) => message.from === 'them'))
  const receivedCount = received.reduce((sum, list) => sum + list.length, 0)
  const counted = useRef(receivedCount)
  useEffect(() => {
    if (receivedCount > counted.current && !open && settings.notifyMessages) {
      const at = received.findIndex((list) => list.length > 0)
      toast(friends[at].name, received[at][received[at].length - 1].text, 'chat')
    }
    counted.current = receivedCount
  }, [receivedCount])

  const unlocked = (game.achievements ?? []).filter((achievement) => isUnlocked(achievement, stats))
  const known = useRef(unlocked.map((achievement) => achievement.id))
  useEffect(() => {
    const fresh = unlocked.filter((achievement) => !known.current.includes(achievement.id))
    known.current = unlocked.map((achievement) => achievement.id)
    if (settings.notifyAchievements) fresh.forEach((a) => toast(`Achievement unlocked: ${a.name}`, a.description, 'achievements'))
  }, [unlocked.length])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const typing = event.target instanceof Element && event.target.closest('input, textarea, select') !== null
      if (event.shiftKey && event.code === SHORTCUT_CODES[settings.shortcut] && (!typing || event.code === 'Tab')) {
        event.preventDefault()
        event.stopPropagation()
        if (!event.repeat) setOpen((now) => !now)
      } else if (event.code === KEY_CODES[settings.screenshotKey] && !typing && !event.repeat) {
        event.preventDefault()
        capture()
      } else if (event.key === 'Escape' && open) {
        setOpen(false)
      } else if (event.code === 'Space' && !open && !(event.target as Element).closest?.('button')) {
        event.preventDefault()
        if (!event.repeat) engine.current?.press()
      }
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [settings.shortcut, settings.screenshotKey, open, capture])

  // Keys reach the game as soon as it starts, and again when the overlay closes.
  useEffect(() => {
    if (!open) root.current?.focus({ preventScroll: true })
  }, [open])

  return (
    <div ref={root} tabIndex={-1} className="absolute inset-0 overflow-hidden bg-black focus-visible:outline-none">
      <LockGame ref={engine} game={game} startLock={stats.locks + 1} showFps={settings.showFps} onReport={(change) => report(gameId, change)} />
      {!open && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 p-5 text-center text-sm text-body">
          <p className="rounded-xs bg-black/70 px-3 py-1.5">Press Space or click when the pick crosses the notch</p>
          <button type="button" onClick={() => setOpen(true)} className="pointer-events-auto h-9 rounded-xs bg-black/70 px-3 hover:bg-chrome-raised hover:text-bright">
            <kbd className="font-sans font-semibold text-bright">{settings.shortcut.replace('+', ' + ')}</kbd> Screw overlay
          </button>
          {gameId !== 'locks' && <p className="rounded-xs bg-black/70 px-3 py-1 text-xs">{game.title} runs a stand-in game in this prototype</p>}
        </div>
      )}
      <Overlay
        open={open}
        request={request}
        gameId={gameId}
        seconds={seconds}
        onClose={() => setOpen(false)}
        onCapture={capture}
        onExit={() => (onExit ? onExit() : navigate('library-game', { gameId }))}
      />
      <div aria-live="polite" className="pointer-events-none absolute bottom-20 right-4 z-50 flex w-72 flex-col gap-2 sm:bottom-4">
        <AnimatePresence>
          {toasts.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              onClick={() => {
                setRequest({ panel: item.panel })
                setOpen(true)
                setToasts((all) => all.filter((t) => t.id !== item.id))
              }}
              className="pointer-events-auto border-l-2 border-accent bg-panel px-4 py-3 text-left shadow-window hover:bg-panel-raised"
            >
              <span className="block text-sm font-semibold text-bright">{item.title}</span>
              <span className="mt-0.5 block truncate text-[13px] text-body">{item.text}</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

let nextToast = 1

const SHORTCUT_CODES = { 'Shift+Tab': 'Tab', 'Shift+`': 'Backquote', 'Shift+O': 'KeyO' }
const KEY_CODES = { F9: 'F9', F10: 'F10', P: 'KeyP' }
