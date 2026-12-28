import React from 'react'

import { ArtImage } from './ArtImage'
import { usePlayer } from './player'

/** The signed-in account's picture. Size it with `className`. */
export function AccountAvatar({ className = '' }: { className?: string }) {
  return <ArtImage art={usePlayer().account.avatar} className={className} />
}
