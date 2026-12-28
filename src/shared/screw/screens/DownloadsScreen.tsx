import React from 'react'
import { CheckCircle2, Download, Pause, Play, Trash2 } from 'lucide-react'

import { GameIcon } from '../ArtImage'
import { gameById } from '../games'
import { Shell } from '../Shell'
import { useShell } from '../context'

export function DownloadsScreen() {
  const { downloads, setDownloads, installed } = useShell()
  const active = downloads.queue[0]
  const paused = downloads.state === 'paused'
  return (
    <Shell route="downloads">
      <div className="min-h-full bg-[#1b2838] p-5 text-body sm:p-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-5"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">SCREW library</p><h1 className="mt-1 text-3xl font-semibold text-bright">Downloads</h1></div><button type="button" onClick={() => setDownloads({ state: paused ? 'updating' : 'paused' })} className="flex items-center gap-2 bg-panel-raised px-4 py-2 text-sm hover:bg-panel-hover">{paused ? <Play className="size-4" /> : <Pause className="size-4" />}{paused ? 'Resume all' : 'Pause all'}</button></div>
          <section className="mt-6 bg-panel p-5"><div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center bg-accent text-chrome"><Download className="size-5" /></span><div><h2 className="font-semibold text-bright">{active ? `Downloading ${gameById(active).title}` : 'All downloads complete'}</h2><p className="text-sm text-muted">{active ? `${Math.round(downloads.progress)}% complete` : 'Your installed games are ready to play.'}</p></div></div>{active && <div className="mt-5 h-2 bg-field"><div className="h-full bg-accent transition-all" style={{ width: `${downloads.progress}%` }} /></div>}</section>
          <section className="mt-8"><h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">Queue</h2><div className="space-y-2">{downloads.queue.length ? downloads.queue.map((id) => <div key={id} className="flex items-center gap-3 bg-panel/80 p-3"><GameIcon game={gameById(id)} className="size-12" /><div className="min-w-0 flex-1"><p className="truncate font-medium text-bright">{gameById(id).title}</p><p className="text-xs text-muted">{gameById(id).size} · {id === active ? 'Downloading now' : 'Queued'}</p></div><button type="button" aria-label={`Remove ${gameById(id)}`} className="p-2 text-muted hover:text-bright"><Trash2 className="size-4" /></button></div>) : <div className="bg-panel/80 p-8 text-center text-sm text-muted"><CheckCircle2 className="mx-auto mb-2 size-8 text-ingame" />Nothing is waiting in the queue.</div>}</div></section>
          <p className="mt-8 text-xs text-muted">{installed.length} games are installed on this SCREW client.</p>
        </div>
      </div>
    </Shell>
  )
}
