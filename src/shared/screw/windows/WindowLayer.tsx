import React, { useEffect } from 'react'

import { useShell } from '../context'
import { MessageDialog } from './MessageDialog'
import { windowComponents } from './registry'

/** Every open window, over whichever page is showing. */
export function WindowLayer() {
  const { windows, openWindow, closeWindow } = useShell()
  const front = windows[windows.length - 1]?.id

  useEffect(() => {
    if (!front) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) closeWindow(front)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [front, closeWindow])

  // Kept in a steady order and stacked by z-index, so raising one never remounts it.
  const steady = [...windows].sort((a, b) => a.id.localeCompare(b.id))
  return (
    <div className="pointer-events-none absolute inset-0 z-40">
      {steady.map(({ id, data }) => {
        const Window = windowComponents[id]
        const onClose = () => closeWindow(id)
        return (
          <div
            key={id}
            className="absolute inset-0"
            style={{ zIndex: windows.findIndex((w) => w.id === id) + 1 }}
            onPointerDownCapture={() => id !== front && openWindow(id)}
          >
            {Window ? <Window data={data} onClose={onClose} /> : <MessageDialog id={id} onClose={onClose} />}
          </div>
        )
      })}
    </div>
  )
}
