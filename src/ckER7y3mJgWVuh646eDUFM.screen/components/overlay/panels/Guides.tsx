import React, { useState } from 'react'
import { ArrowLeft, Star } from 'lucide-react'

import { gameById } from '../../../../shared/screw/games'

import type { PanelProps } from '../types'

export function Guides({ api }: PanelProps) {
  const guides = gameById(api.gameId).guides ?? []
  const [kind, setKind] = useState<(typeof KINDS)[number]>('All')
  const [reading, setReading] = useState<string | null>(null)
  const guide = guides.find((g) => g.id === reading)
  if (guides.length === 0) return <p className="p-4 text-sm">Nobody has written a guide for this game yet.</p>

  if (guide) {
    return (
      <article className="mt-2 min-h-0 flex-1 overflow-y-auto px-4 pb-5 text-sm">
        <button type="button" onClick={() => setReading(null)} className="flex h-9 items-center gap-1.5 text-[13px] text-link hover:text-bright">
          <ArrowLeft className="size-4" />
          All guides
        </button>
        <h3 className="mt-2 text-lg font-semibold leading-snug text-bright">{guide.title}</h3>
        <p className="mt-1 flex items-center gap-3 text-[13px] text-muted">
          By {guide.author} <Stars rating={guide.rating} />
        </p>
        {guide.body.map((paragraph) => (
          <p key={paragraph} className="mt-3 max-w-prose leading-relaxed">
            {paragraph}
          </p>
        ))}
      </article>
    )
  }
  return (
    <div className="mt-2 flex min-h-0 flex-1 flex-col text-[13px]">
      <div className="flex gap-1 px-4 pb-2">
        {KINDS.map((name) => (
          <button key={name} type="button" aria-pressed={kind === name} onClick={() => setKind(name)} className={`h-8 whitespace-nowrap rounded-xs px-2.5 ${kind === name ? 'bg-menu text-bright' : 'hover:text-bright'}`}>
            {LABELS[name]}
          </button>
        ))}
      </div>
      <ul className="min-h-0 flex-1 overflow-y-auto">
        {guides
          .filter((g) => kind === 'All' || g.kind === kind)
          .map((g) => (
            <li key={g.id} className="border-t border-chrome-line">
              <button type="button" onClick={() => setReading(g.id)} className="flex w-full items-center gap-4 px-4 py-3 text-left hover:bg-panel-raised">
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-bright">{g.title}</span>
                  <span className="mt-0.5 block text-muted">By {g.author}</span>
                </span>
                <Stars rating={g.rating} />
              </button>
            </li>
          ))}
      </ul>
    </div>
  )
}

export function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5`} className="flex shrink-0 gap-0.5 text-body">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`size-3 ${n <= rating ? 'fill-current' : 'text-menu-line'}`} />
      ))}
    </span>
  )
}

const KINDS = ['All', 'Guide', 'Tip', 'Resource'] as const
const LABELS = { All: 'All', Guide: 'Guides', Tip: 'Community tips', Resource: 'Resources' }
