import React, { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { Maximize2, Minimize2, Pin, X } from 'lucide-react'

export type Box = { x: number; y: number; width: number; height: number }

type Props = {
  title: string
  box: Box
  onClose: () => void
  /** Drawn in the title bar in place of the title. */
  header?: ReactNode
  /** Leave out for a window that cannot be pinned. */
  pinned?: boolean
  onPin?: () => void
  /** The front window wears the blue edge. */
  front?: boolean
  opacity?: number
  children: ReactNode
}

/**
 * A window to drag by its title bar and resize from its corner. On a phone it
 * fills the layer it is in instead.
 */
export function FloatingWindow({ title, box: start, onClose, header, pinned, onPin, front = true, opacity = 1, children }: Props) {
  const root = useRef<HTMLElement>(null)
  const [box, setBox] = useState(start)
  const [full, setFull] = useState(false)

  function track(event: PointerEvent, change: (from: Box, dx: number, dy: number, area: DOMRect) => Box) {
    const element = root.current
    const area = element?.offsetParent?.getBoundingClientRect()
    if (!element || !area || full || event.button !== 0) return
    if ((event.target as Element).closest('button, input, a')) return
    const at = element.getBoundingClientRect()
    const from = { x: at.left - area.left, y: at.top - area.top, width: at.width, height: at.height }
    const handle = event.currentTarget as HTMLElement
    const startX = event.clientX
    const startY = event.clientY
    handle.setPointerCapture(event.pointerId)
    const move = (e: globalThis.PointerEvent) => setBox(change(from, e.clientX - startX, e.clientY - startY, area))
    const stop = () => {
      handle.removeEventListener('pointermove', move)
      handle.removeEventListener('pointerup', stop)
      handle.removeEventListener('pointercancel', stop)
    }
    handle.addEventListener('pointermove', move)
    handle.addEventListener('pointerup', stop)
    handle.addEventListener('pointercancel', stop)
  }

  const place = {
    '--x': `${box.x}px`,
    '--y': `${box.y}px`,
    '--w': `${box.width}px`,
    '--h': `${box.height}px`,
    opacity,
  } as CSSProperties
  return (
    <section
      ref={root}
      role="dialog"
      aria-label={title}
      style={place}
      className={`pointer-events-auto absolute inset-0 flex flex-col overflow-hidden border-t bg-panel text-body shadow-window ${
        front ? 'border-accent' : 'border-chrome-line'
      } ${
        full
          ? ''
          : 'sm:inset-auto sm:left-[max(0px,min(var(--x),calc(100%_-_var(--w))))] sm:top-(--y) sm:h-[min(var(--h),calc(100%_-_var(--y)))] sm:w-[min(var(--w),100%)]'
      }`}
    >
      <header
        onPointerDown={(event) =>
          track(event, (from, dx, dy, area) => ({
            ...from,
            x: clamp(from.x + dx, 0, area.width - from.width),
            y: clamp(from.y + dy, 0, area.height - 60),
          }))
        }
        className="flex shrink-0 touch-none items-start gap-2 pl-4 sm:cursor-grab sm:active:cursor-grabbing"
      >
        <div className="min-w-0 flex-1">{header ?? <h2 className="truncate pt-3.5 text-lg font-bold text-bright">{title}</h2>}</div>
        <div className="flex pr-1 pt-1 text-muted">
          {onPin && (
            <WindowButton label={pinned ? 'Unpin from game' : 'Keep visible in game'} pressed={pinned} onClick={onPin}>
              <Pin className={`size-3.5 ${pinned ? 'fill-current text-accent' : ''}`} />
            </WindowButton>
          )}
          <WindowButton label={full ? 'Restore size' : 'Maximize'} onClick={() => setFull(!full)} className="hidden sm:flex">
            {full ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
          </WindowButton>
          <WindowButton label={`Close ${title}`} onClick={onClose}>
            <X className="size-4" />
          </WindowButton>
        </div>
      </header>
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      {!full && (
        <div
          aria-hidden
          onPointerDown={(event) =>
            track(event, (from, dx, dy, area) => ({
              ...from,
              width: clamp(from.width + dx, 240, area.width - from.x),
              height: clamp(from.height + dy, 200, area.height - from.y),
            }))
          }
          className="absolute bottom-0 right-0 hidden size-4 cursor-nwse-resize touch-none border-b-2 border-r-2 border-menu-line sm:block"
        />
      )}
    </section>
  )
}

const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(value, Math.max(low, high)))

function WindowButton({
  label,
  pressed,
  onClick,
  className = 'flex',
  children,
}: {
  label: string
  pressed?: boolean
  onClick: () => void
  className?: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      onClick={onClick}
      className={`size-8 items-center justify-center hover:text-bright ${className}`}
    >
      {children}
    </button>
  )
}
