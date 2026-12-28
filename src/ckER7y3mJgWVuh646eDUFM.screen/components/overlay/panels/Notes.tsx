import React, { useState } from 'react'
import { FilePlus2, Trash2 } from 'lucide-react'

import { usePlayer } from '../../../../shared/screw/player'

import type { PanelProps } from '../types'

/** Notes kept per game. */
export function Notes({ api }: PanelProps) {
  const { notesOf, setNotes } = usePlayer()
  const notes = notesOf(api.gameId)
  const [selected, setSelected] = useState(notes[0]?.id)
  const note = notes.find((n) => n.id === selected) ?? notes[0]
  const update = (change: { title?: string; body?: string }) => setNotes(api.gameId, notes.map((n) => (n.id === note.id ? { ...n, ...change } : n)))
  return (
    <div className="mt-3 flex min-h-0 flex-1 text-[13px]">
      <div className="flex w-32 shrink-0 flex-col bg-panel-raised">
        <ul className="min-h-0 flex-1 overflow-y-auto">
          {notes.map((n) => (
            <li key={n.id}>
              <button type="button" aria-current={n.id === note?.id} onClick={() => setSelected(n.id)} className={`h-9 w-full truncate px-4 text-left ${n.id === note?.id ? 'bg-menu text-bright' : 'text-body hover:text-bright'}`}>
                {n.title || 'Untitled'}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            const id = `note-${Date.now()}`
            setNotes(api.gameId, [...notes, { id, title: 'New note', body: '' }])
            setSelected(id)
          }}
          className="flex h-10 items-center gap-2 px-4 text-body hover:text-bright"
        >
          <FilePlus2 className="size-4" />
          New note
        </button>
      </div>
      {note ? (
        <div className="flex min-w-0 flex-1 flex-col bg-field">
          <div className="flex items-center border-b border-chrome-line">
            <input aria-label="Note title" value={note.title} onChange={(event) => update({ title: event.target.value })} className="h-10 min-w-0 flex-1 bg-transparent px-4 font-semibold text-bright" />
            <button type="button" aria-label="Delete note" title="Delete note" onClick={() => setNotes(api.gameId, notes.filter((n) => n.id !== note.id))} className="flex size-10 items-center justify-center text-muted hover:text-danger">
              <Trash2 className="size-4" />
            </button>
          </div>
          <textarea aria-label="Note" placeholder="Write something to remember" value={note.body} onChange={(event) => update({ body: event.target.value })} className="min-h-0 flex-1 resize-none bg-transparent p-4 leading-relaxed text-body placeholder:text-muted" />
        </div>
      ) : (
        <p className="p-4 text-muted">No notes for this game yet.</p>
      )}
    </div>
  )
}
