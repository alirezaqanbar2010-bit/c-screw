/** One region of a picture: the whole file's size, and the part to show. */
export type Art = {
  src: string
  size: [number, number]
  crop: [number, number, number, number]
}

/** Counters a running game reports. Achievements unlock when one reaches a goal. */
export type StatId = 'pins' | 'locks' | 'misses' | 'streak' | 'flawless' | 'minutes'
export type Stats = Record<StatId, number>

export type Achievement = {
  id: string
  name: string
  description: string
  stat: StatId
  goal: number
  /** Share of all players who have it. */
  global: number
}

export type Guide = { id: string; title: string; author: string; rating: number; kind: 'Guide' | 'Tip' | 'Resource'; body: string[] }

export type Game = {
  id: string
  title: string
  cover?: Art
  icon?: Art
  /** Landscape art. */
  wide?: Art
  /** Large background picture. */
  hero?: string
  favorite?: boolean
  demo?: boolean
  size: string
  lastPlayed?: string
  achievements?: Achievement[]
  guides?: Guide[]
}

const UPLOADS = 'https://cdn.magicpatterns.com/uploads/'
const GENERATED = 'https://cdn.magicpatterns.com/patterns/generated-images/'
const LIBRARY = UPLOADS + 'bUzLbHnxUGp3zxA2k5znvx/Screenshot_2026-12-28_223623.png'
const DEALS = UPLOADS + 'f37ZBcnHaio4XtzgweHYdH/Home.png'
const DEEP_DEALS = UPLOADS + 'sfAvxdbtE2k4o7sKkfoKop/Add_Store_Entry.png'
const DOWNLOADS = UPLOADS + 'uLnBty8phy4ChQCi41t6bN/Screenshot_2026-12-28_223706.png'

export const LOCKS_HERO = GENERATED + '92fdb083-ce49-4f04-9e5a-23d319e3230f.jpg'
export const LOCKS_VAULT = GENERATED + 'e4b67dee-56a8-428f-8b63-0fee33ff9913.jpg'
export const LOCKS_CORRIDOR = GENERATED + '29b16e49-7d76-4f53-a28c-31c0100edaea.jpg'
export const LOCKS_BENCH = GENERATED + '4ef08222-7ce6-4685-96c3-6b8ffc1c67b1.jpg'

const COLUMNS = [355, 499, 643, 786, 930, 1074, 1218]
const ROWS = [121, 310, 499]
const cover = (column: number, row: number): Art => ({
  src: LIBRARY,
  size: [1365, 718],
  crop: [COLUMNS[column], ROWS[row], 110, 165],
})
const icon = (y: number): Art => ({ src: LIBRARY, size: [1365, 718], crop: [27, y, 20, 20] })
const deal = (column: number, row: number): Art => ({
  src: DEALS,
  size: [1361, 715],
  crop: [[72, 375, 678, 981][column], [132, 339][row], 291, 166],
})
const deepDeal = (column: number): Art => ({
  src: DEEP_DEALS,
  size: [1359, 718],
  crop: [[88, 481, 875][column], 357, 381, 218],
})

export const games: Game[] = [
  { id: 'apex', title: 'Apex Legends', cover: cover(0, 0), size: '75.2 GB' },
  { id: 'bloons', title: 'Bloons TD Battles 2', cover: cover(1, 0), icon: icon(237), favorite: true, size: '1.1 GB', lastPlayed: 'Dec 21' },
  { id: 'cod', title: 'Call of Duty®', cover: cover(2, 0), icon: icon(263), favorite: true, size: '148.6 GB', lastPlayed: 'Nov 30' },
  { id: 'control', title: 'CONTROL Resonant Demo', cover: cover(3, 0), demo: true, size: '18.4 GB' },
  { id: 'cs2', title: 'Counter-Strike 2', cover: cover(4, 0), icon: icon(289), favorite: true, size: '57.9 GB', lastPlayed: 'Dec 12' },
  { id: 'delta', title: 'Delta Force', cover: cover(5, 0), size: '91.0 GB' },
  { id: 'fc26', title: 'EA SPORTS FC 26 Showcase', cover: cover(6, 0), demo: true, size: '42.3 GB' },
  { id: 'fc27', title: 'EA SPORTS FC 27 Demo', cover: cover(0, 1), demo: true, size: '44.7 GB' },
  { id: 'fm27', title: 'Football Manager 27 Demo', cover: cover(2, 1), demo: true, size: '7.8 GB' },
  {
    id: 'goals',
    title: 'GOALS',
    cover: cover(4, 1),
    icon: icon(341),
    wide: { src: DOWNLOADS, size: [1365, 715], crop: [2, 80, 680, 196] },
    favorite: true,
    size: '3.5 GB',
    lastPlayed: 'Dec 18',
  },
  { id: 'halo', title: 'Halo Infinite', cover: cover(5, 1), size: '68.5 GB' },
  {
    id: 'locks',
    title: 'Locks',
    cover: cover(6, 1),
    icon: icon(367),
    hero: LOCKS_HERO,
    favorite: true,
    size: '640 MB',
    lastPlayed: 'Today',
    achievements: [
      { id: 'first-click', name: 'First Click', description: 'Set your first pin', stat: 'pins', goal: 1, global: 96.2 },
      { id: 'open-sesame', name: 'Open Sesame', description: 'Open a lock', stat: 'locks', goal: 1, global: 88.4 },
      { id: 'light-touch', name: 'Light Touch', description: 'Open a lock without slipping', stat: 'flawless', goal: 1, global: 52.7 },
      { id: 'steady-hands', name: 'Steady Hands', description: 'Set 12 pins in a row', stat: 'streak', goal: 12, global: 31.5 },
      { id: 'locksmith', name: 'Locksmith', description: 'Open 5 locks', stat: 'locks', goal: 5, global: 43.4 },
      { id: 'butterfingers', name: 'Butterfingers', description: 'Slip 10 times', stat: 'misses', goal: 10, global: 61.0 },
      { id: 'pin-collector', name: 'Pin Collector', description: 'Set 100 pins', stat: 'pins', goal: 100, global: 18.9 },
      { id: 'night-shift', name: 'Night Shift', description: 'Play for 10 hours', stat: 'minutes', goal: 600, global: 9.3 },
    ],
    guides: [
      {
        id: 'timing',
        title: 'Reading the dial: when to press',
        author: 'Packidel',
        rating: 5,
        kind: 'Guide',
        body: [
          'Watch the notch, not the pick. Your eyes settle on the target and the pick arrives in your side vision.',
          'Press as the tip touches the near edge of the notch. Waiting for the middle is already late on fast locks.',
          'The pick turns around after every pin, so the next notch is often behind it. Take one breath before you look for it.',
        ],
      },
      {
        id: 'steady',
        title: 'Getting Steady Hands without tears',
        author: 'AliCyrus',
        rating: 4,
        kind: 'Guide',
        body: [
          'A slip resets the pins of the lock you are on and your row, but not the locks you have opened.',
          'Early locks turn slowly. Build the row there: the first three locks have twelve pins between them.',
          'Nothing is timed. Let the pick pass the notch once and take it on the second turn.',
        ],
      },
      {
        id: 'slips',
        title: 'Slips cost less than you think',
        author: 'Cosmohammadi',
        rating: 4,
        kind: 'Tip',
        body: ['Passing a notch is free. Only pressing outside it counts as a slip, so when in doubt, wait another turn.'],
      },
      {
        id: 'controls',
        title: 'Controls and shortcuts',
        author: 'Screw',
        rating: 3,
        kind: 'Resource',
        body: [
          'Space, or a click anywhere on the game, sets a pin.',
          'The overlay and screenshot shortcuts can be changed under Settings in the overlay.',
        ],
      },
    ],
  },
  { id: 'lostlight', title: 'Lost Light', cover: cover(0, 2), size: '22.0 GB' },
  { id: 'mcoc', title: 'Marvel Contest of Champions', cover: cover(1, 2), icon: icon(575), size: '9.6 GB' },
  { id: 'rivals', title: 'Marvel Rivals', cover: cover(2, 2), icon: icon(393), favorite: true, size: '83.1 GB', lastPlayed: 'Oct 4' },
  { id: 'miniroyale', title: 'Mini Royale', cover: cover(3, 2), size: '2.4 GB' },
  { id: 'oncehuman', title: 'Once Human', cover: cover(4, 2), size: '55.3 GB' },
  { id: 'overcooked', title: 'Overcooked 2.exe', size: '7.0 GB' },
  { id: 'party', title: 'Party Animals', cover: cover(6, 2), size: '12.7 GB' },
  { id: 'recroom', title: 'Rec Room', icon: icon(445), favorite: true, size: '5.8 GB' },
  { id: 'rumble', title: 'Rumble Club', icon: icon(471), favorite: true, size: '3.2 GB', lastPlayed: 'Dec 26' },
  { id: 'spacewar', title: 'Spacewar', icon: icon(419), favorite: true, size: '2 MB', lastPlayed: 'Dec 27' },
  { id: 'stumble', title: 'Stumble Guys', icon: icon(497), favorite: true, size: '1.9 GB', lastPlayed: 'Dec 24' },
  { id: 'finals', title: 'THE FINALS', cover: cover(1, 1), icon: icon(315), favorite: true, size: '28.8 GB' },
  { id: 'r6', title: 'Tom Clancy’s Rainbow Six Siege', icon: icon(523), favorite: true, size: '61.4 GB' },
]

export const gameById = (id: string): Game => games.find((game) => game.id === id) ?? games.find((game) => game.id === 'locks')!

export const NO_STATS: Stats = { pins: 0, locks: 0, misses: 0, streak: 0, flawless: 0, minutes: 0 }

export type StoreItem = {
  id: string
  title: string
  art: Art
  /** Yen, before the discount. */
  price: number
  sale: number
  off: number
  tags: string[]
}

export const deals: StoreItem[] = [
  { id: 'meccha', title: 'Meccha Chameleon', art: deal(0, 0), price: 790, sale: 474, off: 40, tags: ['Party', 'Multiplayer'] },
  { id: 'bf6', title: 'Battlefield 6', art: deal(1, 0), price: 9800, sale: 2450, off: 75, tags: ['Shooter', 'Multiplayer'] },
  { id: 're4', title: 'Resident Evil 4', art: deal(2, 0), price: 3990, sale: 997, off: 75, tags: ['Horror', 'Action'] },
  { id: 'corridor2', title: 'Shadow Corridor 2', art: deal(3, 0), price: 2480, sale: 1984, off: 20, tags: ['Horror', 'Stealth'] },
  { id: 'mhrise', title: 'Monster Hunter Rise', art: deal(0, 1), price: 3990, sale: 798, off: 80, tags: ['Action', 'Co-op'] },
  { id: 'dq11', title: 'Dragon Quest XI S', art: deal(1, 1), price: 5478, sale: 2739, off: 50, tags: ['RPG', 'Story'] },
  { id: 'kh', title: 'Kingdom Hearts HD 1.5+2.5 ReMIX', art: deal(2, 1), price: 5280, sale: 3168, off: 40, tags: ['RPG', 'Action'] },
  { id: 'dworigins', title: 'Dynasty Warriors: Origins', art: deal(3, 1), price: 9680, sale: 6776, off: 30, tags: ['Action', 'Story'] },
]

export const deepDeals: StoreItem[] = [
  { id: 'endless2', title: 'Endless Space 2', art: deepDeal(0), price: 4880, sale: 488, off: 90, tags: ['Strategy', 'Space'] },
  { id: 'alanwake', title: 'Alan Wake', art: deepDeal(1), price: 1700, sale: 170, off: 90, tags: ['Thriller', 'Story'] },
  { id: 'wolf2', title: 'Wolfenstein II: The New Colossus', art: deepDeal(2), price: 8618, sale: 689, off: 92, tags: ['Shooter', 'Story'] },
]

export const yen = (amount: number) => `¥ ${amount.toLocaleString('en-US')}`
