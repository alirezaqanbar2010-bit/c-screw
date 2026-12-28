import React, { useState } from 'react'

import { AchievementIcon, AchievementRow } from '../../../../shared/screw/AchievementRow'
import { gameById } from '../../../../shared/screw/games'
import { isUnlocked, usePlayer } from '../../../../shared/screw/player'

import type { PanelProps } from '../types'

export function Achievements({ api }: PanelProps) {
  const stats = usePlayer().statsOf(api.gameId)
  const [tab, setTab] = useState<(typeof TABS)[number]>('In progress')
  const [query, setQuery] = useState('')
  const all = gameById(api.gameId).achievements ?? []
  const done = all.filter((achievement) => isUnlocked(achievement, stats))
  if (all.length === 0) return <p className="p-4 text-sm">This game has no achievements.</p>

  const percent = Math.round((done.length / all.length) * 100)
  const listed = (tab === 'Global' ? [...all].sort((a, b) => b.global - a.global) : all.filter((a) => done.includes(a) === (tab === 'Unlocked'))).filter((a) =>
    `${a.name} ${a.description}`.toLowerCase().includes(query.trim().toLowerCase()),
  )
  return (
    <div className="mt-3 flex min-h-0 flex-1 flex-col text-[13px]">
      <div className="px-4">
        <p className="flex justify-between font-semibold text-bright">
          <span>
            {done.length} of {all.length} achievements unlocked
          </span>
          <span className="tabular-nums">{percent}%</span>
        </p>
        <div className="mt-2 h-1.5 bg-field">
          <div className="h-full bg-accent" style={{ width: `${percent}%` }} />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-1 gap-y-2 px-4">
        {TABS.map((name) => (
          <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)} className={`h-8 whitespace-nowrap rounded-xs px-2.5 ${tab === name ? 'bg-menu text-bright' : 'text-body hover:text-bright'}`}>
            {name}
          </button>
        ))}
        <input type="search" aria-label="Search achievements" placeholder="Search" value={query} onChange={(event) => setQuery(event.target.value)} className="h-8 min-w-24 flex-1 bg-field px-2.5 text-bright placeholder:text-muted" />
      </div>
      <ul className="mt-3 min-h-0 flex-1 space-y-1.5 overflow-y-auto px-4 pb-4">
        {listed.length === 0 && <li className="py-2 text-muted">{query ? `Nothing matches “${query}”.` : tab === 'Unlocked' ? 'Nothing unlocked yet.' : 'You have unlocked them all.'}</li>}
        {listed.map((achievement) =>
          tab === 'Global' ? (
            <li key={achievement.id} className="relative flex items-center gap-3 bg-field p-2">
              <span className="absolute inset-y-0 left-0 bg-panel-raised" style={{ width: `${achievement.global}%` }} />
              <AchievementIcon id={achievement.id} done={done.includes(achievement)} className="relative size-10" />
              <span className="relative min-w-0 flex-1 leading-tight">
                <span className="block text-sm font-semibold text-bright">{achievement.name}</span>
                <span className="mt-0.5 block text-xs text-body">{achievement.description}</span>
              </span>
              <span className="relative tabular-nums text-bright">{achievement.global}%</span>
            </li>
          ) : (
            <AchievementRow key={achievement.id} achievement={achievement} stats={stats} />
          ),
        )}
      </ul>
    </div>
  )
}

const TABS = ['In progress', 'Unlocked', 'Global'] as const
