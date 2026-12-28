import React from 'react'

import { AddFriendForm } from '../../../../shared/screw/AddFriendForm'
import { Chat } from '../../../../shared/screw/Chat'
import { FriendCard } from '../../../../shared/screw/FriendCard'
import { FriendsList } from '../../../../shared/screw/FriendsList'
import { MyStatus } from '../../../../shared/screw/MyStatus'
import { friendById, friends } from '../../../../shared/screw/friends'
import { gameById } from '../../../../shared/screw/games'

import type { PanelProps } from '../types'

export function FriendsPanel({ api }: PanelProps) {
  const show = (panel: 'chat' | 'profile') => (friendId: string) => {
    api.setFriendId(friendId)
    api.openPanel(panel)
  }
  return (
    <>
      <MyStatus playing={gameById(api.gameId).title} />
      <FriendsList onChat={show('chat')} onProfile={show('profile')} onAdd={() => api.openPanel('add-friend')} />
    </>
  )
}

export function ChatPanel({ api }: PanelProps) {
  return (
    <div className="mt-3 flex min-h-0 flex-1 flex-col">
      <Chat friendId={api.friendId} onSelect={api.setFriendId} />
    </div>
  )
}

export function ProfilePanel({ api }: PanelProps) {
  return (
    <div className="mt-3 min-h-0 flex-1 overflow-y-auto px-4 pb-5">
      <FriendCard friend={friendById(api.friendId) ?? friends[0]} onChat={() => api.openPanel('chat')} />
    </div>
  )
}

export function AddFriendPanel() {
  return (
    <div className="mt-3 min-h-0 flex-1 overflow-y-auto px-4 pb-5">
      <AddFriendForm />
    </div>
  )
}
