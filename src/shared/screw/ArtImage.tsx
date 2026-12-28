import React from 'react'

import type { Art, Game } from './games'
import { ScreenshotCrop } from './ScreenshotCrop'

export function ArtImage({ art, alt, className = '' }: { art: Art; alt?: string; className?: string }) {
  return <ScreenshotCrop src={art.src} size={art.size} crop={art.crop} alt={alt} className={className} />
}

/** Portrait cover, or a plain titled one for a game that came without art. */
export function GameCover({ game, className = '' }: { game: Game; className?: string }) {
  if (game.cover) return <ArtImage art={game.cover} alt={game.title} className={`aspect-[2/3] w-full ${className}`} />
  return (
    <span className={`flex aspect-[2/3] w-full flex-col items-center gap-3 bg-cover-blank px-2 pt-5 text-center text-sm leading-snug text-body ${className}`}>
      {game.title}
      {game.icon && <ArtImage art={game.icon} className="size-10" />}
    </span>
  )
}

export function GameIcon({ game, className = 'size-5' }: { game: Game; className?: string }) {
  const art = game.icon ?? game.cover
  if (!art) return <span className={`block shrink-0 bg-cover-blank ${className}`} />
  return <ArtImage art={art} className={`shrink-0 ${className}`} />
}
