import React from 'react'
import { ArrowLeft, Clock3, Download, Play, Star, Trophy } from 'lucide-react'

import { AchievementRow } from '../AchievementRow'
import { GameCover } from '../ArtImage'
import { gameById } from '../games'
import { Shell } from '../Shell'
import { useShell } from '../context'
import { usePlayer } from '../player'

export function LibraryGameScreen({ gameId }: { gameId: string }) {
  const game = gameById(gameId)
  const { installed, navigate } = useShell()
  const { statsOf } = usePlayer()
  const stats = statsOf(game.id)
  const ready = installed.includes(game.id)
  return (
    <Shell route="library-game">
      <div className="min-h-full bg-[#192738] text-body">
        <div className="relative min-h-[300px] overflow-hidden border-b border-black/40 bg-[#102033]">
          {game.hero && <img src={game.hero} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />}
          <div className="absolute inset-0 bg-gradient-to-r from-[#102033] via-[#102033]/85 to-transparent" />
          <div className="relative mx-auto flex max-w-6xl flex-col gap-5 px-6 py-8 sm:flex-row sm:items-end sm:gap-7 sm:py-12">
            <GameCover game={game} className="w-32 shrink-0 shadow-2xl sm:w-40" />
            <div className="min-w-0 flex-1">
              <button type="button" onClick={() => navigate('library')} className="mb-6 flex items-center gap-1 text-xs text-link hover:text-bright"><ArrowLeft className="size-3.5" /> Back to library</button>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Your library</p>
              <h1 className="mt-1 text-3xl font-bold text-bright sm:text-5xl">{game.title}</h1>
              <p className="mt-2 flex items-center gap-2 text-sm text-body"><Clock3 className="size-4 text-accent" /> {Math.floor(stats.minutes / 60)} hours played · {stats.locks} locks opened</p>
              <div className="mt-5 flex flex-wrap gap-2"><button type="button" onClick={() => navigate('in-game', { gameId: game.id })} className="flex h-10 items-center gap-2 bg-play px-5 font-semibold text-white hover:bg-play-hover"><Play className="size-4 fill-current" /> {ready ? 'Play' : 'Install'}</button><button type="button" className="flex h-10 items-center gap-2 bg-panel-raised px-4 text-sm hover:bg-panel-hover"><Star className="size-4" /> Favorite</button></div>
            </div>
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-8 lg:grid-cols-[1fr_320px]">
          <section><div className="mb-3 flex items-center gap-2"><Trophy className="size-5 text-accent" /><h2 className="text-lg font-semibold text-bright">Achievements</h2></div>{game.achievements ? <ul className="grid gap-2 sm:grid-cols-2">{game.achievements.map((achievement) => <AchievementRow key={achievement.id} achievement={achievement} stats={stats} />)}</ul> : <p className="bg-panel p-4 text-sm text-muted">Achievements will appear here when this game adds them.</p>}</section>
          <aside className="h-fit bg-panel/80 p-5"><h2 className="text-sm font-semibold uppercase tracking-wide text-bright">Game details</h2><dl className="mt-4 space-y-3 text-sm"><div className="flex justify-between gap-4"><dt className="text-muted">Size</dt><dd>{game.size}</dd></div><div className="flex justify-between gap-4"><dt className="text-muted">Last played</dt><dd>{game.lastPlayed ?? 'Never'}</dd></div><div className="flex justify-between gap-4"><dt className="text-muted">Status</dt><dd className="text-ingame">{ready ? 'Ready to play' : 'Not installed'}</dd></div></dl><button type="button" className="mt-6 flex w-full items-center justify-center gap-2 border border-chrome-line py-2 text-sm hover:bg-panel-hover"><Download className="size-4" /> Manage installation</button></aside>
        </div>
      </div>
    </Shell>
  )
}
