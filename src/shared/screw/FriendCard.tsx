import React from 'react'
import { MessageSquare } from 'lucide-react'

import { ArtImage, GameIcon } from './ArtImage'
import type { Friend } from './friends'
import { gameById } from './games'

/** A friend at a glance, for places that cannot leave for their full profile. */
export function FriendCard({ friend, onChat }: { friend: Friend; onChat: () => void }) {
  return (
    <div className="text-[13px]">
      <div className="flex items-center gap-4">
        <ArtImage art={friend.avatar} className={`size-16 shrink-0 border-r-2 ${friend.online ? 'border-online' : 'border-offline'}`} />
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-bright">{friend.name}</p>
          <p className={friend.online ? 'text-online' : 'text-muted'}>{friend.online ? 'Online' : `Last online ${friend.lastOnline}`}</p>
          <p className="text-muted">Level {friend.level}</p>
        </div>
      </div>
      <button type="button" onClick={onChat} className="mt-4 flex h-8 items-center gap-2 rounded-xs bg-accent-strong px-3 font-medium text-bright hover:brightness-115">
        <MessageSquare className="size-4" />
        Send a message
      </button>
      <h3 className="mt-5 font-semibold text-bright">Recent games</h3>
      <ul className="mt-2 space-y-2.5">
        {friend.played.map((entry) => (
          <li key={entry.gameId} className="flex items-center gap-3">
            <GameIcon game={gameById(entry.gameId)} className="size-8" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-body">{gameById(entry.gameId).title}</span>
              <span className="text-muted">
                {entry.hours} hours, played {entry.when}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
