import React, { useState } from 'react'
import { Camera, Download, Trash2 } from 'lucide-react'

import { usePlayer } from '../../../../shared/screw/player'

import type { PanelProps } from '../types'

/** Real pictures of the running game, newest first. */
export function Screenshots({ api }: PanelProps) {
  const { screenshots, removeScreenshot, overlay } = usePlayer()
  const [selected, setSelected] = useState<string | null>(null)
  const shots = screenshots.filter((shot) => shot.gameId === api.gameId)
  const shot = shots.find((s) => s.id === selected) ?? shots[0]
  return (
    <div className="mt-3 flex min-h-0 flex-1 flex-col px-4 pb-4 text-[13px]">
      <div className="flex items-center justify-between gap-3 pb-3">
        <p className="text-muted">{overlay.screenshotKey} takes one while you play</p>
        <button
          type="button"
          onClick={() => {
            setSelected(null)
            api.capture()
          }}
          className="flex h-8 shrink-0 items-center gap-2 rounded-xs bg-accent-strong px-3 font-medium text-bright hover:brightness-115"
        >
          <Camera className="size-4" />
          Take screenshot
        </button>
      </div>
      {shot ? (
        <>
          <img src={shot.src} alt={`Taken ${shot.at}`} className="min-h-0 w-full flex-1 bg-black object-contain" />
          <div className="flex items-center gap-1 py-1">
            <span className="flex-1 text-muted">{shot.at}</span>
            <a href={shot.src} download={`screw-${api.gameId}-${shot.id}.jpg`} aria-label="Save to computer" title="Save to computer" className="flex size-9 items-center justify-center text-muted hover:text-bright">
              <Download className="size-4" />
            </a>
            <button type="button" aria-label="Delete screenshot" title="Delete screenshot" onClick={() => removeScreenshot(shot.id)} className="flex size-9 items-center justify-center text-muted hover:text-danger">
              <Trash2 className="size-4" />
            </button>
          </div>
          <div className="flex shrink-0 gap-2 overflow-x-auto p-0.5">
            {shots.map((s) => (
              <button key={s.id} type="button" aria-label={`Show screenshot from ${s.at}`} aria-current={s.id === shot.id} onClick={() => setSelected(s.id)} className={`shrink-0 border-2 ${s.id === shot.id ? 'border-accent' : 'border-transparent'}`}>
                <img src={s.src} alt="" className="h-12 w-20 object-cover" />
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="flex flex-1 items-center justify-center bg-field p-6 text-center text-body">No screenshots of this game yet.</div>
      )}
    </div>
  )
}
