import React, { useMemo, useState } from 'react'
import { ChevronDown, Filter, Grid2X2, List, Search, Star, Timer } from 'lucide-react'

import { GameCover, GameIcon } from '../ArtImage'
import { games } from '../games'
import { Shell } from '../Shell'
import { useShell } from '../context'

export function LibraryScreen() {
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const filtered = useMemo(() => games.filter((game) => game.title.toLowerCase().includes(query.toLowerCase())), [query])
  return (
    <Shell route="library">
      <div className="flex min-h-full bg-[#202731] text-body">
        <LibrarySidebar query={query} setQuery={setQuery} />
        <main className="min-w-0 flex-1 bg-[#1b2838] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <h1 className="text-lg font-semibold text-bright">All Games <span className="text-muted">({filtered.length})</span></h1>
              <button type="button" className="flex items-center gap-1 bg-panel-raised px-2 py-1 text-xs text-body hover:bg-panel-hover">Sort by Alphabetical <ChevronDown className="size-3.5" /></button>
            </div>
            <div className="flex items-center gap-1">
              <button type="button" aria-label="Grid view" onClick={() => setView('grid')} className={`flex size-8 items-center justify-center ${view === 'grid' ? 'bg-accent text-chrome' : 'bg-panel-raised text-muted hover:text-bright'}`}><Grid2X2 className="size-4" /></button>
              <button type="button" aria-label="List view" onClick={() => setView('list')} className={`flex size-8 items-center justify-center ${view === 'list' ? 'bg-accent text-chrome' : 'bg-panel-raised text-muted hover:text-bright'}`}><List className="size-4" /></button>
            </div>
          </div>
          {view === 'grid' ? <GameGrid games={filtered} /> : <GameList games={filtered} />}
        </main>
      </div>
    </Shell>
  )
}

function LibrarySidebar({ query, setQuery }: { query: string; setQuery: (value: string) => void }) {
  const { navigate } = useShell()
  const favorites = games.filter((game) => game.favorite)
  return (
    <aside className="hidden w-60 shrink-0 border-r border-black/30 bg-[#242b35] lg:block">
      <button type="button" onClick={() => navigate('library')} className="flex h-11 w-full items-center gap-2 border-b border-black/30 bg-[#3c424d] px-4 text-left text-sm font-semibold text-bright hover:bg-[#4a515c]">Home <span className="ml-auto text-muted">⌂</span></button>
      <div className="flex items-center justify-between border-b border-black/20 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted"><span>Games</span><ChevronDown className="size-4" /></div>
      <div className="flex items-center gap-2 border-b border-black/20 px-3 py-2 text-muted"><Search className="size-4" /><input value={query} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)} aria-label="Search library" placeholder="Search" className="w-full bg-transparent text-sm text-body outline-none placeholder:text-muted" /><Filter className="size-4" /></div>
      <div className="p-3">
        <p className="mb-2 border-b border-black/20 pb-1 text-xs font-bold uppercase tracking-wide text-muted">Favorites <span className="font-normal">({favorites.length})</span></p>
        {favorites.map((game) => <button key={game.id} type="button" onClick={() => navigate('library-game', { gameId: game.id })} className="flex w-full items-center gap-2 px-1 py-1.5 text-left text-sm hover:bg-panel-hover hover:text-bright"><GameIcon game={game} className="size-5" /><span className="truncate">{game.title}</span></button>)}
        <p className="mb-2 mt-5 border-b border-black/20 pb-1 text-xs font-bold uppercase tracking-wide text-muted">All games</p>
        <p className="px-1 text-xs leading-5 text-muted">Your collection is ready. Select a title to see its activity and launch it.</p>
      </div>
    </aside>
  )
}

function GameGrid({ games: visibleGames }: { games: typeof games }) {
  const { navigate } = useShell()
  return <div className="grid grid-cols-2 gap-x-4 gap-y-6 pt-6 sm:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-6">{visibleGames.map((game) => <button type="button" key={game.id} onClick={() => navigate('library-game', { gameId: game.id })} className="group text-left"><div className="relative overflow-hidden shadow-md transition duration-200 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:ring-2 group-hover:ring-accent"><GameCover game={game} />{game.demo && <span className="absolute left-0 top-0 bg-[#72aa43] px-2 py-1 text-[10px] font-bold uppercase text-white">Demo</span>}</div><p className="mt-2 truncate text-sm font-medium text-body group-hover:text-link">{game.title}</p>{game.lastPlayed && <p className="mt-0.5 flex items-center gap-1 text-xs text-muted"><Timer className="size-3" />{game.lastPlayed}</p>}</button>)}</div>
}

function GameList({ games: visibleGames }: { games: typeof games }) {
  const { navigate } = useShell()
  return <div className="space-y-1 pt-5">{visibleGames.map((game) => <button key={game.id} type="button" onClick={() => navigate('library-game', { gameId: game.id })} className="flex w-full items-center gap-3 bg-panel/70 p-2 text-left hover:bg-panel-hover"><GameIcon game={game} className="size-12" /><span className="min-w-0 flex-1"><span className="block truncate font-semibold text-bright">{game.title}</span><span className="text-xs text-muted">{game.size} {game.lastPlayed ? `· Last played ${game.lastPlayed}` : '· Not played yet'}</span></span>{game.favorite && <Star className="size-4 fill-accent text-accent" />}</button>)}</div>
}
