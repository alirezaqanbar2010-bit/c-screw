import type { Art } from './games'

export type Account = { id: string; name: string; login: string; avatar: Art }

const PICKER = 'https://cdn.magicpatterns.com/uploads/9xjSwcap5kiCeeyFq9fr1E/Screenshot_2026-12-28_224207.png'

export const accounts: Account[] = [
  {
    id: 'alireza',
    name: 'alireza',
    login: 'alirezaqanbari',
    avatar: {
      src: 'https://cdn.magicpatterns.com/uploads/vWyCiE8SDkD5EtzwarqRCG/Screenshot_2026-12-28_223858.png',
      size: [1365, 716],
      crop: [214, 129, 164, 164],
    },
  },
  { id: 'cyrus', name: 'Cyrus', login: 'cyrus_q', avatar: { src: PICKER, size: [1365, 719], crop: [475, 311, 96, 96] } },
  { id: 'pixel', name: 'Pixel', login: 'pixelknight', avatar: { src: PICKER, size: [1365, 719], crop: [595, 311, 96, 96] } },
  {
    id: 'aligango',
    name: 'Aligango',
    login: 'aliasgharqanbar2010',
    avatar: { src: PICKER, size: [1365, 719], crop: [715, 305, 96, 96] },
  },
]
