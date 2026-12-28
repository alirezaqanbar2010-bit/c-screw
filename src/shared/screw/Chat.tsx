import React, { useEffect, useRef, useState } from 'react'
import { SendHorizontal } from 'lucide-react'

import { AccountAvatar } from './AccountAvatar'
import { ArtImage } from './ArtImage'
import { useShell } from './context'
import { friendById, friends } from './friends'
import { usePlayer } from './player'

type Props = { friendId: string; onSelect: (friendId: string) => void }

/** One conversation, with a tab for each friend who has one. */
export function Chat({ friendId, onSelect }: Props) {
  const { chats, unread, account, sendMessage, markRead } = usePlayer()
  const { status } = useShell()
  const [draft, setDraft] = useState('')
  const log = useRef<HTMLDivElement>(null)
  const friend = friendById(friendId) ?? friends[0]
  const messages = chats[friend.id] ?? []
  const tabs = friends.filter((f) => f.id === friend.id || chats[f.id]?.length)
  const waiting = unread[friend.id] ?? 0

  useEffect(() => {
    if (waiting) markRead(friend.id)
  }, [waiting, friend.id, markRead])
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages.length, friend.id])

  return (
    <div className="flex min-h-0 flex-1 flex-col text-[13px]">
      <div role="tablist" aria-label="Conversations" className="flex shrink-0 overflow-x-auto bg-field">
        {tabs.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={f.id === friend.id}
            onClick={() => onSelect(f.id)}
            className={`flex h-9 shrink-0 items-center gap-2 px-3 ${f.id === friend.id ? 'bg-panel-raised' : 'hover:bg-panel'} ${f.online ? 'text-online' : 'text-muted'}`}
          >
            <ArtImage art={f.avatar} className="size-5" />
            {f.name}
            {(unread[f.id] ?? 0) > 0 && <span className="rounded-xs bg-ingame px-1.5 text-[11px] font-bold text-chrome">{unread[f.id]}</span>}
          </button>
        ))}
      </div>
      <div ref={log} role="log" className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 && <p className="text-muted">Nothing here yet. Say something to {friend.name}.</p>}
        {messages.map((message, i) => (
          <div key={i} className="flex gap-2.5">
            {message.from === 'me' ? <AccountAvatar className="size-6 shrink-0" /> : <ArtImage art={friend.avatar} className="size-6 shrink-0" />}
            <div className="min-w-0">
              <p className="leading-tight">
                <span className="text-online">{message.from === 'me' ? account.name : friend.name}</span>{' '}
                <span className="text-[11px] text-muted">{message.at}</span>
              </p>
              <p className="mt-0.5 break-words">{message.text}</p>
            </div>
          </div>
        ))}
      </div>
      {!friend.online && <p className="px-4 pb-2 text-[11px] text-muted">{friend.name} is offline and will see this next time.</p>}
      <form
        className="mb-3 mr-4 ml-3 flex shrink-0 bg-field"
        onSubmit={(event) => {
          event.preventDefault()
          const text = draft.trim()
          if (!text || status === 'offline') return
          sendMessage(friend.id, text)
          setDraft('')
        }}
      >
        <input
          aria-label={`Message ${friend.name}`}
          placeholder={status === 'offline' ? 'Go online to chat' : `Message ${friend.name}`}
          disabled={status === 'offline'}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          className="h-10 min-w-0 flex-1 bg-transparent px-3 text-bright placeholder:text-muted"
        />
        <button type="submit" aria-label="Send" disabled={!draft.trim()} className="flex w-11 items-center justify-center bg-panel-raised text-bright hover:bg-panel-hover disabled:text-menu-line">
          <SendHorizontal className="size-4" />
        </button>
      </form>
    </div>
  )
}
