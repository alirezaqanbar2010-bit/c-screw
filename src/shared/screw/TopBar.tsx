import React, { useState } from 'react'
import { Bell, ChevronDown, Megaphone, Minus, Monitor, Square, X } from 'lucide-react'

import { AccountAvatar } from './AccountAvatar'
import { ArtImage } from './ArtImage'
import { SCREW_LOGO } from './brand'
import { useShell } from './context'
import { MenuButton } from './Menu'
import { friends } from './friends'
import { useMenus } from './menus'
import { usePlayer } from './player'

/** Menu bar on the left; news, notifications, account and window controls on the right. */
export function TopBar() {
  const { openWindow, setHidden, status } = useShell()
  const [open, setOpen] = useState<string | null>(null)
  const menus = useMenus()
  const { account, unread } = usePlayer()
  const waiting = friends.filter((friend) => unread[friend.id])
  return (
    <div className="flex h-9 items-end justify-between pl-3 pr-2 sm:pl-3.5">
      <nav aria-label="Application menu" className="relative flex text-[13px]">
        {menus.bar.map((menu) => (
          <MenuButton
            key={menu.id}
            id={menu.id}
            label={menu.label}
            groups={menu.groups}
            open={open}
            setOpen={setOpen}
            hoverSwitch
            wrapperClassName="sm:relative"
            className={`flex h-7 items-center gap-1.5 px-1.5 sm:px-[7px] ${
              open === menu.id ? 'text-bright' : 'text-muted hover:text-bright'
            }`}
          >
            {menu.id === 'screw' && <img src={SCREW_LOGO} alt="" className="size-4" />}
            {menu.label}
          </MenuButton>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="What’s new"
          title="What’s new"
          onClick={() => openWindow('whats-new')}
          className="hidden h-6 w-12 items-center justify-center rounded-xs bg-accent text-chrome transition-colors duration-150 hover:bg-link md:flex"
        >
          <Megaphone className="size-4" />
        </button>
        <MenuButton
          id="notifications"
          label="Notifications"
          open={open}
          setOpen={setOpen}
          align="right"
          panel={
            waiting.length ? (
              waiting.map((friend) => (
                <button
                  key={friend.id}
                  type="button"
                  onClick={() => {
                    setOpen(null)
                    openWindow('chat', { friendId: friend.id })
                  }}
                  className="flex h-12 w-full items-center gap-3 px-[18px] text-left hover:bg-menu-hover hover:text-menu-ink"
                >
                  <ArtImage art={friend.avatar} className="size-7" />
                  New message from {friend.name}
                </button>
              ))
            ) : (
              <p className="px-[18px] py-3 text-body">You have no new notifications.</p>
            )
          }
          className={`flex h-6 w-9 items-center justify-center rounded-xs transition-colors duration-150 sm:w-12 ${
            open === 'notifications' ? 'bg-menu text-bright' : waiting.length ? 'bg-ingame text-chrome' : 'bg-chrome-raised text-muted hover:bg-chrome-hover hover:text-bright'
          }`}
        >
          <Bell className="size-3.5 fill-current" />
        </MenuButton>
        <MenuButton
          id="account"
          label={`Account: ${account.name}, ${status}`}
          groups={menus.account}
          open={open}
          setOpen={setOpen}
          align="account"
          className={`flex h-6 items-center text-[13px] transition-colors duration-150 ${
            open === 'account' ? 'bg-menu' : 'bg-chrome-raised hover:bg-chrome-hover'
          } ${status === 'offline' || status === 'invisible' ? 'text-muted' : 'text-link'}`}
        >
          <AccountAvatar className="size-6" />
          <span className="hidden items-center gap-1 px-1.5 sm:flex">
            {account.name}
            <ChevronDown className="size-3" />
          </span>
        </MenuButton>

        <div className="hidden items-center text-muted sm:flex">
          <WindowButton label="Full screen" className="mr-1.5" onClick={toggleFullScreen}>
            <Monitor className="size-4" />
          </WindowButton>
          <WindowButton label="Minimize" onClick={() => setHidden(true)}>
            <Minus className="size-4" />
          </WindowButton>
          <WindowButton label="Maximize" onClick={toggleFullScreen}>
            <Square className="size-3.5" />
          </WindowButton>
          <WindowButton label="Close" onClick={() => setHidden(true)} danger>
            <X className="size-4" />
          </WindowButton>
        </div>
      </div>
    </div>
  )
}

function WindowButton({
  label,
  onClick,
  danger = false,
  className = '',
  children,
}: {
  label: string
  onClick: () => void
  danger?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`flex h-7 w-8 items-center justify-center transition-colors duration-150 hover:text-bright ${
        danger ? 'hover:bg-danger' : 'hover:bg-chrome-hover'
      } ${className}`}
    >
      {children}
    </button>
  )
}

/** Where the browser refuses full screen, such as inside an embed, nothing happens. */
function toggleFullScreen() {
  const change = document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen?.()
  change?.catch(() => undefined)
}
