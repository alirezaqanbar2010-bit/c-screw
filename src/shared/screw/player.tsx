import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { format } from 'date-fns'

import { accounts, type Account } from './account'
import { friendById } from './friends'
import { gameById, NO_STATS, type Achievement, type StatId, type Stats } from './games'

export type Message = { from: 'me' | 'them'; text: string; at: string }
export type Screenshot = { id: string; gameId: string; src: string; at: string }
export type Note = { id: string; title: string; body: string }

export type OverlaySettings = {
  shortcut: OverlayShortcut
  screenshotKey: ScreenshotKey
  notifyMessages: boolean
  notifyAchievements: boolean
  notifyScreenshots: boolean
  /** Percent. */
  panelOpacity: number
  dim: number
  showFps: boolean
}
export type OverlayShortcut = 'Shift+Tab' | 'Shift+`' | 'Shift+O'
export type ScreenshotKey = 'F9' | 'F10' | 'P'

type Player = {
  account: Account
  switchAccount: (id: string) => void
  askAccount: boolean
  setAskAccount: (ask: boolean) => void

  chats: Record<string, Message[]>
  unread: Record<string, number>
  sendMessage: (friendId: string, text: string) => void
  receiveMessage: (friendId: string, text: string) => void
  markRead: (friendId: string) => void

  statsOf: (gameId: string) => Stats
  /** Adds to a counter; `streak` keeps the best instead. */
  report: (gameId: string, change: Partial<Stats>) => void

  screenshots: Screenshot[]
  addScreenshot: (gameId: string, src: string) => void
  removeScreenshot: (id: string) => void

  notesOf: (gameId: string) => Note[]
  setNotes: (gameId: string, notes: Note[]) => void

  overlay: OverlaySettings
  setOverlay: (change: Partial<OverlaySettings>) => void
}

const PlayerContext = createContext<Player | null>(null)

export function usePlayer(): Player {
  const player = useContext(PlayerContext)
  if (!player) throw new Error('usePlayer needs a ShellProvider around it')
  return player
}

export const isUnlocked = (achievement: Achievement, stats: Stats) => stats[achievement.stat] >= achievement.goal

/** Everything that belongs to the signed-in person, and outlives any one page or game. */
export function PlayerProvider({ children }: { children: ReactNode }) {
  const [accountId, switchAccount] = useState(accounts[0].id)
  const [askAccount, setAskAccount] = useState(false)
  const [chats, setChats] = useState<Record<string, Message[]>>({ aliagha: [{ from: 'me', text: 'hi', at: '10:40 PM' }] })
  const [unread, setUnread] = useState<Record<string, number>>({})
  const [stats, setStats] = useState<Record<string, Stats>>(PLAYED)
  const [screenshots, setScreenshots] = useState<Screenshot[]>([])
  const [notes, setAllNotes] = useState<Record<string, Note[]>>({ locks: LOCKS_NOTES })
  const [overlay, setAllOverlay] = useState<OverlaySettings>(OVERLAY_DEFAULTS)
  const timers = useRef<number[]>([])
  const replies = useRef(0)

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), [])

  const append = useCallback((friendId: string, from: Message['from'], text: string) => {
    const message = { from, text, at: format(new Date(), 'p') }
    setChats((all) => ({ ...all, [friendId]: [...(all[friendId] ?? []), message] }))
  }, [])

  const receiveMessage = useCallback(
    (friendId: string, text: string) => {
      append(friendId, 'them', text)
      setUnread((all) => ({ ...all, [friendId]: (all[friendId] ?? 0) + 1 }))
    },
    [append],
  )

  const sendMessage = useCallback(
    (friendId: string, text: string) => {
      append(friendId, 'me', text)
      if (!friendById(friendId)?.online) return
      const reply = REPLIES[replies.current++ % REPLIES.length]
      timers.current.push(window.setTimeout(() => receiveMessage(friendId, reply), 1800))
    },
    [append, receiveMessage],
  )

  const markRead = useCallback((friendId: string) => {
    setUnread((all) => (all[friendId] ? { ...all, [friendId]: 0 } : all))
  }, [])

  const report = useCallback((gameId: string, change: Partial<Stats>) => {
    setStats((all) => {
      const next = { ...(all[gameId] ?? NO_STATS) }
      for (const [key, value] of Object.entries(change) as [StatId, number][]) {
        next[key] = key === 'streak' ? Math.max(next.streak, value) : next[key] + value
      }
      return { ...all, [gameId]: next }
    })
  }, [])

  const addScreenshot = useCallback((gameId: string, src: string) => {
    setScreenshots((all) => [{ id: `${Date.now()}-${all.length}`, gameId, src, at: format(new Date(), 'MMM d, p') }, ...all].slice(0, 24))
  }, [])

  const value = useMemo<Player>(
    () => ({
      account: accounts.find((account) => account.id === accountId) ?? accounts[0],
      switchAccount,
      askAccount,
      setAskAccount,
      chats,
      unread,
      sendMessage,
      receiveMessage,
      markRead,
      statsOf: (gameId) => stats[gameId] ?? NO_STATS,
      report,
      screenshots,
      addScreenshot,
      removeScreenshot: (id) => setScreenshots((all) => all.filter((shot) => shot.id !== id)),
      notesOf: (gameId) => notes[gameId] ?? [],
      setNotes: (gameId, next) => setAllNotes((all) => ({ ...all, [gameId]: next })),
      overlay,
      setOverlay: (change) => setAllOverlay((all) => ({ ...all, ...change })),
    }),
    [accountId, askAccount, chats, unread, stats, screenshots, notes, overlay, sendMessage, receiveMessage, markRead, report, addScreenshot],
  )
  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}

const OVERLAY_DEFAULTS: OverlaySettings = {
  shortcut: 'Shift+Tab',
  screenshotKey: 'F9',
  notifyMessages: true,
  notifyAchievements: true,
  notifyScreenshots: true,
  panelOpacity: 95,
  dim: 75,
  showFps: false,
}

const played = (minutes: number): Stats => ({ ...NO_STATS, minutes })

const PLAYED: Record<string, Stats> = {
  locks: { pins: 46, locks: 3, misses: 7, streak: 9, flawless: 1, minutes: 384 },
  bloons: played(1310),
  cod: played(2460),
  cs2: played(8904),
  goals: played(212),
  rivals: played(745),
  rumble: played(1984),
  spacewar: played(36),
  stumble: played(3122),
}

const LOCKS_NOTES: Note[] = [
  { id: 'todo', title: 'To do', body: 'To do:\n\n• set 12 pins in a row\n• open five locks\n• stop pressing too early\n\nask AliAgha how he got Light Touch' },
  { id: 'other', title: 'Other notes', body: 'The pick turns around after every pin.' },
]

const REPLIES = ['hey', 'one sec, almost through this lock', 'nice, send a screenshot', 'join me after this one?']
