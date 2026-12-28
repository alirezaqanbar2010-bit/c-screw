import React, { type ReactNode } from 'react'
import { Award, BookOpen, Images, type LucideIcon } from 'lucide-react'

import { AchievementIcon } from '../../../../shared/screw/AchievementRow'
import { ArtImage, GameCover } from '../../../../shared/screw/ArtImage'
import { friends } from '../../../../shared/screw/friends'
import { gameById } from '../../../../shared/screw/games'
import { isUnlocked, usePlayer } from '../../../../shared/screw/player'

import type { OverlayApi, PanelId, PanelProps } from '../types'
import { Stars } from './Guides'

export function Overview({ api }: PanelProps) {
  const { statsOf, screenshots } = usePlayer()
  const game = gameById(api.gameId)
  const stats = statsOf(game.id)
  const achievements = game.achievements ?? []
  const done = achievements.filter((achievement) => isUnlocked(achievement, stats))
  const latest = done[done.length - 1]
  const shots = screenshots.filter((shot) => shot.gameId === game.id).slice(0, 2)
  const players = friends.filter((friend) => friend.played.some((entry) => entry.gameId === game.id))
  return (
    <div className="mt-3 min-h-0 flex-1 space-y-4 overflow-y-auto px-4 pb-5 text-[13px]">
      {game.hero ? <img src={game.hero} alt="" className="aspect-[5/2] w-full object-cover object-right" /> : <GameCover game={game} className="!w-20" />}
      <div>
        <p className="text-base font-semibold text-bright">{game.title}</p>
        <p className="mt-0.5">
          {(stats.minutes / 60).toFixed(1)} hours played <span className="text-muted">in total</span>
        </p>
      </div>

      {players.length > 0 && (
        <section>
          <h3 className="mb-2 font-semibold text-bright">Friends who play this</h3>
          <div className="flex gap-2">
            {players.map((friend) => (
              <button
                key={friend.id}
                type="button"
                aria-label={`${friend.name}’s profile`}
                title={friend.name}
                onClick={() => {
                  api.setFriendId(friend.id)
                  api.openPanel('profile')
                }}
                className={`border-b-2 ${friend.online ? 'border-online' : 'border-offline'}`}
              >
                <ArtImage art={friend.avatar} className="size-9" />
              </button>
            ))}
          </div>
        </section>
      )}

      {achievements.length > 0 && (
        <Section api={api} panel="achievements" title="Achievements" icon={Award}>
          {latest && (
            <div className="flex items-center gap-3">
              <AchievementIcon id={latest.id} done className="size-9" />
              <div className="leading-tight">
                <p className="font-semibold text-bright">{latest.name}</p>
                <p className="mt-0.5 text-xs text-muted">{latest.global}% of players have this</p>
              </div>
            </div>
          )}
          <p className="mt-2">
            {done.length} of {achievements.length} unlocked
          </p>
        </Section>
      )}

      <Section api={api} panel="screenshots" title="Screenshots" icon={Images}>
        {shots.length > 0 ? (
          <div className="grid grid-cols-2 gap-2">
            {shots.map((shot) => (
              <img key={shot.id} src={shot.src} alt={`Taken ${shot.at}`} className="aspect-video w-full object-cover" />
            ))}
          </div>
        ) : (
          <button type="button" onClick={api.capture} className="text-link hover:text-bright">
            Take your first screenshot
          </button>
        )}
      </Section>

      {game.guides && (
        <Section api={api} panel="guides" title="Top guides" icon={BookOpen}>
          <ul className="space-y-1.5">
            {game.guides.slice(0, 3).map((guide) => (
              <li key={guide.id} className="flex items-center gap-2">
                <span className="min-w-0 flex-1 truncate">{guide.title}</span>
                <Stars rating={guide.rating} />
              </li>
            ))}
          </ul>
        </Section>
      )}
    </div>
  )
}

function Section({ api, panel, title, icon: Icon, children }: { api: OverlayApi; panel: PanelId; title: string; icon: LucideIcon; children: ReactNode }) {
  return (
    <section>
      <button type="button" onClick={() => api.openPanel(panel)} className="-mx-4 mb-2 flex h-8 w-[calc(100%+2rem)] items-center justify-between bg-panel-raised px-4 font-semibold text-bright hover:bg-panel-hover">
        {title}
        <Icon className="size-4 text-muted" />
      </button>
      {children}
    </section>
  )
}
