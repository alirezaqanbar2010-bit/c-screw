import type { Art } from './games'

export type Friend = {
  id: string
  name: string
  avatar: Art
  online: boolean
  /** Said after "Last online". */
  lastOnline?: string
  /** What they played last. */
  played: { gameId: string; when: string; hours: number }[]
  level: number
}

const PAGE = 'https://cdn.magicpatterns.com/uploads/7RvBhcG12ynN6JvqhHVry9/Screenshot_2026-12-28_223929.png'
const avatar = (x: number, y: number): Art => ({ src: PAGE, size: [1365, 717], crop: [x, y, 47, 47] })

export const friends: Friend[] = [
  {
    id: 'aliagha',
    name: 'AliAgha',
    avatar: avatar(358, 388),
    online: true,
    level: 14,
    played: [
      { gameId: 'locks', when: '20 minutes ago', hours: 22.6 },
      { gameId: 'rumble', when: 'yesterday', hours: 61.3 },
    ],
  },
  {
    id: 'agha-arad',
    name: 'Agha Arad',
    avatar: avatar(966, 503),
    online: false,
    lastOnline: '3 weeks ago',
    level: 3,
    played: [{ gameId: 'mcoc', when: '3 weeks ago', hours: 8.1 }],
  },
  {
    id: 'alicyrus',
    name: 'AliCyrus',
    avatar: avatar(358, 503),
    online: false,
    lastOnline: '4 weeks ago',
    level: 21,
    played: [
      { gameId: 'locks', when: '4 weeks ago', hours: 40.2 },
      { gameId: 'cs2', when: '5 weeks ago', hours: 312 },
    ],
  },
  {
    id: 'cosmo',
    name: 'Cosmohammadi',
    avatar: avatar(662, 503),
    online: false,
    lastOnline: '1 day and 21 hours ago',
    level: 9,
    played: [{ gameId: 'stumble', when: '2 days ago', hours: 17.4 }],
  },
  {
    id: 'packidel',
    name: 'Packidel',
    avatar: avatar(358, 565),
    online: false,
    lastOnline: '8 hours ago',
    level: 17,
    played: [
      { gameId: 'locks', when: '9 hours ago', hours: 55.8 },
      { gameId: 'finals', when: 'last week', hours: 73.5 },
    ],
  },
]

export const friendById = (id?: string) => friends.find((friend) => friend.id === id)
