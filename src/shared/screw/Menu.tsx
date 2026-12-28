import React, { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { Check } from 'lucide-react'

export type MenuItem = {
  label: string
  /** Quieter blue text after the label, such as the account name. */
  detail?: string
  checked?: boolean
  onSelect: () => void
}

type Props = {
  id: string
  label: string
  /** Items, split by a rule between each group. */
  groups?: MenuItem[][]
  /** Drawn in place of items. */
  panel?: ReactNode
  open: string | null
  setOpen: (id: string | null) => void
  /** Moves to this menu on hover while a neighbour is open, as a menu bar does. */
  hoverSwitch?: boolean
  align?: 'left' | 'right' | 'account' | 'up'
  className?: string
  wrapperClassName?: string
  children: ReactNode
}

/** A button and the dropdown it opens. Instant on purpose: menus are used constantly. */
export function MenuButton({
  id,
  label,
  groups,
  panel,
  open,
  setOpen,
  hoverSwitch = false,
  align = 'left',
  className = '',
  wrapperClassName = 'relative',
  children,
}: Props) {
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const isOpen = open === id

  useEffect(() => {
    if (!isOpen) return
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [isOpen, setOpen])

  function onKeyDown(event: KeyboardEvent) {
    if (!isOpen) return
    if (event.key === 'Escape') {
      event.stopPropagation()
      setOpen(null)
      trigger.current?.focus()
    }
    if (event.key === 'Tab') setOpen(null)
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const items = Array.from(root.current?.querySelectorAll<HTMLElement>('[data-menu-item]') ?? [])
      if (!items.length) return
      const at = items.indexOf(document.activeElement as HTMLElement)
      const down = event.key === 'ArrowDown'
      const next = at < 0 ? (down ? 0 : items.length - 1) : (at + (down ? 1 : -1) + items.length) % items.length
      items[next].focus()
    }
  }

  return (
    <div ref={root} className={wrapperClassName} onKeyDown={onKeyDown}>
      <button
        ref={trigger}
        type="button"
        aria-label={label}
        aria-haspopup={panel ? 'dialog' : 'menu'}
        aria-expanded={isOpen}
        onClick={() => setOpen(isOpen ? null : id)}
        onMouseEnter={() => hoverSwitch && open !== null && setOpen(id)}
        className={className}
      >
        {children}
      </button>
      {isOpen && (
        <div
          role={panel ? 'dialog' : 'menu'}
          aria-label={label}
          className={`absolute z-40 w-max max-w-[calc(100vw-1.5rem)] bg-menu text-[13px] text-body shadow-menu ${PLACES[align]}`}
        >
          {panel}
          {groups?.map((items, i) => (
            <div key={i} role="group" className={i > 0 ? 'border-t border-menu-line' : ''}>
              {items.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  role={item.checked === undefined ? 'menuitem' : 'menuitemradio'}
                  aria-checked={item.checked}
                  data-menu-item
                  onClick={() => {
                    setOpen(null)
                    trigger.current?.focus()
                    item.onSelect()
                  }}
                  className="group flex h-[33px] w-full items-center gap-1 whitespace-nowrap px-[18px] text-left hover:bg-menu-hover hover:text-menu-ink focus-visible:bg-menu-hover focus-visible:text-menu-ink focus-visible:outline-none"
                >
                  {item.label}
                  {item.detail && (
                    <span className="text-link group-hover:text-accent-strong group-focus-visible:text-accent-strong">
                      {item.detail}
                    </span>
                  )}
                  {item.checked && <Check className="ml-auto size-3.5" />}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const PLACES = {
  left: 'left-0 top-full min-w-[180px]',
  right: 'right-0 top-full mt-0.5',
  account: 'right-0 top-full min-w-[222px] sm:left-0 sm:right-auto',
  up: 'bottom-full left-0 mb-1 min-w-[200px]',
}
