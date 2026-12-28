import React from 'react'
import { Hand, KeyRound, Lock, Moon, MousePointerClick, Repeat, Trophy, Wrench, type LucideIcon } from 'lucide-react'

import type { Achievement, Stats } from './games'
import { isUnlocked } from './player'

/** One achievement: how far along it is, or that it is done. */
export function AchievementRow({ achievement, stats }: { achievement: Achievement; stats: Stats }) {
  const done = isUnlocked(achievement, stats)
  const now = Math.min(stats[achievement.stat], achievement.goal)
  return (
    <li className="flex items-center gap-3 bg-panel-raised p-2">
      <AchievementIcon id={achievement.id} done={done} />
      <div className="min-w-0 flex-1 leading-tight">
        <p className={`text-sm font-semibold ${done ? 'text-bright' : 'text-body'}`}>{achievement.name}</p>
        <p className="mt-0.5 text-xs text-muted">{achievement.description}</p>
        {!done && (
          <span className="mt-1.5 block h-1 bg-field">
            <span className="block h-full bg-accent" style={{ width: `${(now / achievement.goal) * 100}%` }} />
          </span>
        )}
      </div>
      <span className="shrink-0 pr-1 text-right text-xs tabular-nums text-muted">{done ? 'Unlocked' : `${now} / ${achievement.goal}`}</span>
    </li>
  )
}

export function AchievementIcon({ id, done, className = 'size-10' }: { id: string; done: boolean; className?: string }) {
  const Icon = ICONS[id] ?? Trophy
  return (
    <span className={`flex shrink-0 items-center justify-center ${done ? 'bg-accent-strong text-bright' : 'bg-field text-muted'} ${className}`}>
      <Icon className="size-1/2" />
    </span>
  )
}

const ICONS: Record<string, LucideIcon> = {
  'first-click': MousePointerClick,
  'open-sesame': Lock,
  'light-touch': Hand,
  'steady-hands': Repeat,
  locksmith: KeyRound,
  'pin-collector': Wrench,
  'night-shift': Moon,
}
