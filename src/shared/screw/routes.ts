/**
 * Every page of the launcher. A page is built when the design's index.tsx has an
 * entry for its route in `pages`; until then the Empty Page stands in for it.
 *
 * `tab` lights a tab in the main nav. `url` shows the address row; leave it out
 * for pages of the app itself, such as the library.
 */
export type RouteId =
  | 'store'
  | 'library'
  | 'library-game'
  | 'downloads'
  | 'community'
  | 'profile'
  | 'friends'
  | 'in-game'

export type NavTab = 'store' | 'library' | 'community' | 'profile'

/** What a page was opened with, e.g. `navigate('library-game', { gameId: 'locks' })`. */
export type RouteParams = Record<string, string>

export type RouteEntry = { route: RouteId; params: RouteParams }

export const routes: Record<RouteId, { title: string; tab?: NavTab; url?: string }> = {
  store: { title: 'Store', tab: 'store', url: 'https://store.screw.com/' },
  library: { title: 'Library', tab: 'library' },
  'library-game': { title: 'Game', tab: 'library' },
  downloads: { title: 'Downloads', tab: 'library' },
  community: { title: 'Community', tab: 'community', url: 'https://community.screw.com/' },
  profile: { title: 'Profile', tab: 'profile', url: 'https://community.screw.com/id/alireza/' },
  friends: { title: 'Friends', tab: 'profile', url: 'https://community.screw.com/id/alireza/friends/' },
  /** The running game, full window: draws without the Shell, and hides open windows. */
  'in-game': { title: 'In game' },
}
