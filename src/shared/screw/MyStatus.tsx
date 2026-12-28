import React from 'react'

import { AccountAvatar } from './AccountAvatar'
import { useShell, type Status } from './context'
import { usePlayer } from './player'

/** The signed-in person at the top of their friends list, with a status to set. */
export function MyStatus({ playing }: { playing?: string }) {
  const { status, setStatus } = useShell()
  const { account } = usePlayer()
  const shown = status === 'online' && playing
  return (
    <div className="flex shrink-0 items-center gap-3 px-4 pb-3 pt-2">
      <AccountAvatar className={`size-11 shrink-0 border-r-2 ${shown ? 'border-ingame' : status === 'online' ? 'border-online' : 'border-offline'}`} />
      <div className="min-w-0 flex-1 text-[13px] leading-tight">
        <p className={`truncate font-semibold ${shown ? 'text-ingame' : status === 'online' ? 'text-online' : 'text-body'}`}>{account.name}</p>
        {shown && <p className="mt-0.5 truncate text-ingame">{playing}</p>}
      </div>
      <select aria-label="Your status" value={status} onChange={(event) => setStatus(event.target.value as Status)} className="h-8 bg-panel-raised px-1.5 text-xs text-body">
        <option value="online">Online</option>
        <option value="away">Away</option>
        <option value="invisible">Invisible</option>
        <option value="offline">Offline</option>
      </select>
    </div>
  )
}
