import React, { useState } from 'react'
import { ChevronDown, ChevronRight, Search, User, UserPlus } from 'lucide-react'

import { ArtImage } from './ArtImage'
import { useShell } from './context'
import { friends, type Friend } from './friends'
import { gameById } from './games'
import { usePlayer } from './player'

type Props = {
  onChat: (friendId: string) => void
  onProfile: (friendId: string) => void
  onAdd: () => void
}

/** Friends, online first, each with what they are up to. A row opens the chat. */
export function FriendsList({ onChat, onProfile, onAdd }: Props) {
  const { status, setStatus } = useShell()
  const [query, setQuery] = useState<string | null>(null)
  const [showOffline, setShowOffline] = useState(true)
  const found = friends.filter((friend) => friend.name.toLowerCase().includes((query ?? '').trim().toLowerCase()))
  const online = found.filter((friend) => friend.online)
  const offline = found.filter((friend) => !friend.online)

  if (status === 'offline') {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center text-sm">
        <p>You’re offline, so friends and chat are too.</p>
        <button type="button" onClick={() => setStatus('online')} className="h-8 rounded-xs bg-accent-strong px-4 font-medium text-bright hover:brightness-115">
          Go online
        </button>
      </div>
    )
  }
  const rows = { onChat, onProfile }
  return (
    <div className="flex min-h-0 flex-1 flex-col text-[13px]">
      <div className="flex h-8 shrink-0 items-center bg-menu pl-4 pr-1.5">
        <h3 className="flex-1 font-semibold text-body">Friends</h3>
        <button type="button" aria-label="Search friends" aria-pressed={query !== null} onClick={() => setQuery(query === null ? '' : null)} className="flex size-8 items-center justify-center text-muted hover:text-bright">
          <Search className="size-4" />
        </button>
        <button type="button" aria-label="Add a friend" onClick={onAdd} className="flex size-8 items-center justify-center text-muted hover:text-bright">
          <UserPlus className="size-4" />
        </button>
      </div>
      {query !== null && (
        <input autoFocus type="search" aria-label="Friend’s name" placeholder="Friend’s name" value={query} onChange={(event) => setQuery(event.target.value)} className="mx-3 mt-2 h-8 shrink-0 bg-field px-2.5 text-bright placeholder:text-muted" />
      )}
      <div className="min-h-0 flex-1 overflow-y-auto py-2">
        {found.length === 0 && <p className="px-4 py-3 text-muted">No friend is called “{query}”.</p>}
        {online.length > 0 && (
          <>
            <h4 className="px-4 py-1.5 text-body">
              Online Friends <span className="text-muted">({online.length})</span>
            </h4>
            <ul>{online.map((friend) => <Row key={friend.id} friend={friend} {...rows} />)}</ul>
          </>
        )}
        {offline.length > 0 && (
          <>
            <button type="button" aria-expanded={showOffline} onClick={() => setShowOffline(!showOffline)} className="mt-2 flex w-full items-center gap-1 border-t border-chrome-line px-4 pb-1.5 pt-3 text-left hover:text-bright">
              Offline <span className="text-muted">({offline.length})</span>
              {showOffline ? <ChevronDown className="ml-auto size-3.5" /> : <ChevronRight className="ml-auto size-3.5" />}
            </button>
            {showOffline && <ul>{offline.map((friend) => <Row key={friend.id} friend={friend} {...rows} />)}</ul>}
          </>
        )}
      </div>
    </div>
  )
}

function Row({ friend, onChat, onProfile }: { friend: Friend } & Pick<Props, 'onChat' | 'onProfile'>) {
  const unread = usePlayer().unread[friend.id] ?? 0
  const [last] = friend.played
  return (
    <li className="flex items-center hover:bg-panel-raised">
      <button type="button" title={`Chat with ${friend.name}`} onClick={() => onChat(friend.id)} className="flex min-w-0 flex-1 items-center gap-2.5 py-1.5 pl-4 text-left">
        <ArtImage art={friend.avatar} className={`size-8 shrink-0 border-r-2 ${friend.online ? 'border-online' : 'border-offline opacity-60'}`} />
        <span className="min-w-0 flex-1 leading-tight">
          <span className={`block truncate ${friend.online ? 'text-online' : 'text-muted'}`}>{friend.name}</span>
          <span className="block truncate text-[11px] text-muted">
            {friend.online ? `Played ${gameById(last.gameId).title} ${last.when}` : `Last online ${friend.lastOnline}`}
          </span>
        </span>
        {unread > 0 && (
          <span aria-label={`${unread} unread`} className="rounded-xs bg-ingame px-1.5 text-[11px] font-bold text-chrome">
            {unread}
          </span>
        )}
      </button>
      <button type="button" aria-label={`${friend.name}’s profile`} title="View profile" onClick={() => onProfile(friend.id)} className="mr-1.5 flex size-9 shrink-0 items-center justify-center text-muted hover:text-bright">
        <User className="size-4" />
      </button>
    </li>
  )
}
