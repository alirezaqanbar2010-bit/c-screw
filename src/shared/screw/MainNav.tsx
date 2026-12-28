import React from 'react'
import { ArrowLeft, ArrowRight, Lock, RefreshCw } from 'lucide-react'

import { useShell } from './context'
import { usePlayer } from './player'
import { routes, type NavTab, type RouteId } from './routes'

/** Back and forward, the four tabs, and the address row on pages that have one. */
export function MainNav({ route, url }: { route: RouteId; url?: string }) {
  const { back, forward, canGoBack, canGoForward, navigate, reload } = useShell()
  const { account } = usePlayer()
  const { tab, url: routeUrl } = routes[route]
  const address = url ?? routeUrl
  return (
    <div className="px-3 sm:px-4">
      <nav aria-label="Main" className="flex h-[42px] items-center sm:pb-2">
        <HistoryButton label="Back" disabled={!canGoBack} onClick={back}>
          <ArrowLeft className="size-5" strokeWidth={2.5} />
        </HistoryButton>
        <HistoryButton label="Forward" disabled={!canGoForward} onClick={forward}>
          <ArrowRight className="size-5" strokeWidth={2.5} />
        </HistoryButton>
        <div className="flex gap-3 pl-1 sm:gap-5 sm:pl-0">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-current={tab === id ? 'page' : undefined}
              onClick={() => navigate(id)}
              className={`whitespace-nowrap border-b-[3px] pt-1 text-[13px] font-semibold uppercase leading-6 sm:text-lg sm:leading-[26px] ${
                tab === id ? 'border-accent text-accent' : 'border-transparent text-body hover:text-bright'
              }`}
            >
              {label ?? account.name}
            </button>
          ))}
        </div>
      </nav>
      {address && (
        <div className="flex h-7 items-start gap-2 pb-2 text-[11px] text-muted sm:-mt-1.5 sm:h-5 sm:pb-0">
          <button type="button" aria-label="Reload" title="Reload" onClick={reload} className="p-0.5 hover:text-bright">
            <RefreshCw className="size-3.5" />
          </button>
          <span className="flex min-w-0 items-center gap-2 pl-2 leading-[18px]">
            <Lock className="size-3 shrink-0" />
            <span className="truncate">{address}</span>
          </span>
        </div>
      )}
    </div>
  )
}

const TABS: { id: NavTab; label?: string }[] = [
  { id: 'store', label: 'Store' },
  { id: 'library', label: 'Library' },
  { id: 'community', label: 'Community' },
  // Called by the account's name.
  { id: 'profile' },
]

function HistoryButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="mr-1 flex h-7 w-5 items-center justify-center text-body hover:text-bright disabled:text-menu-line sm:mr-3"
    >
      {children}
    </button>
  )
}
