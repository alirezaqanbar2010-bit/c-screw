import React, { useState } from 'react'
import { Download, Plus, Users } from 'lucide-react'

import { GameIcon } from './ArtImage'
import { useShell } from './context'
import { gameById } from './games'
import { MenuButton } from './Menu'
import { useMenus } from './menus'

/** Add a Game, what is downloading, and Friends & Chat. */
export function BottomBar() {
  const { navigate, openWindow } = useShell()
  const { addGame } = useMenus()
  const [open, setOpen] = useState<string | null>(null)
  return (
    <footer className="relative grid h-12 shrink-0 grid-cols-[auto_1fr_auto] items-center gap-3 border-t border-chrome-line bg-chrome px-4 text-xs text-muted sm:grid-cols-[1fr_minmax(0,410px)_1fr]">
      <MenuButton
        id="add-game"
        label="Add a Game"
        groups={addGame}
        open={open}
        setOpen={setOpen}
        align="up"
        wrapperClassName="relative justify-self-start"
        className={`flex h-8 items-center gap-2 hover:text-bright ${open ? 'text-bright' : ''}`}
      >
        <span className="flex size-4 items-center justify-center rounded-xs bg-muted text-chrome">
          <Plus className="size-3" strokeWidth={3.5} />
        </span>
        <span className="hidden sm:inline">Add a Game</span>
      </MenuButton>

      <button
        type="button"
        onClick={() => navigate('downloads')}
        className="flex h-8 min-w-0 items-center justify-center gap-2.5 hover:text-bright"
      >
        <DownloadStatus />
      </button>

      <button
        type="button"
        aria-label="Friends & Chat"
        onClick={() => openWindow('friends-list')}
        className="mr-1 flex h-8 items-center gap-2 justify-self-end hover:text-bright"
      >
        <span className="hidden sm:inline">Friends &amp; Chat</span>
        <span className="flex size-4 items-center justify-center rounded-xs bg-muted text-chrome">
          <Users className="size-3" strokeWidth={3} />
        </span>
      </button>
    </footer>
  )
}

function DownloadStatus() {
  const { state, queue, progress } = useShell().downloads
  const queued = queue.length
  const glyph = (
    <span className="flex size-4 shrink-0 items-center justify-center rounded-xs bg-muted text-chrome">
      <Download className="size-3" strokeWidth={3} />
    </span>
  )
  if (state === 'updating') {
    return (
      <>
        {queue[0] ? <GameIcon game={gameById(queue[0])} className="size-[26px]" /> : glyph}
        <span className="min-w-0 flex-1">
          <span className="flex justify-between">
            <span>Updating</span>
            <span>{Math.round(progress)}%</span>
          </span>
          <span className="mt-1 block h-[3px] bg-black">
            <span className="block h-full bg-accent" style={{ width: `${progress}%` }} />
          </span>
        </span>
      </>
    )
  }
  return (
    <>
      {glyph}
      <span className="truncate">
        {state === 'paused'
          ? `Downloads Paused – ${queued} ${queued === 1 ? 'Item' : 'Items'} Queued`
          : 'Manage Downloads'}
      </span>
    </>
  )
}
