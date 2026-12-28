import { useShell, type Status } from './context'
import type { MenuItem } from './Menu'
import { usePlayer } from './player'

type BarMenu = { id: string; label: string; groups: MenuItem[][] }

/** What each menu lists. Items open a page with `navigate` or a window with `openWindow`. */
export function useMenus(): { bar: BarMenu[]; account: MenuItem[][]; addGame: MenuItem[][] } {
  const { navigate, openWindow, status, setStatus } = useShell()

  const { account } = usePlayer()

  const statusItem = (label: string, value: Status): MenuItem => ({
    label,
    checked: status === value,
    onSelect: () => setStatus(value),
  })

  const bar: BarMenu[] = [
    {
      id: 'screw',
      label: 'Screw',
      groups: [
        [
          { label: 'Change Account…', onSelect: () => openWindow('change-account') },
          { label: 'Sign Out…', onSelect: () => openWindow('sign-out') },
          status === 'offline'
            ? { label: 'Go Online', onSelect: () => setStatus('online') }
            : { label: 'Go Offline', onSelect: () => setStatus('offline') },
        ],
        [{ label: 'Check for Screw Client Updates…', onSelect: () => openWindow('check-updates') }],
        [{ label: 'Restore Game Backup…', onSelect: () => openWindow('restore-backup') }],
        [{ label: 'Settings', onSelect: () => openWindow('settings') }],
        [{ label: 'Exit', onSelect: () => openWindow('exit') }],
      ],
    },
    {
      id: 'view',
      label: 'View',
      groups: [
        [
          { label: 'Store', onSelect: () => navigate('store') },
          { label: 'Library', onSelect: () => navigate('library') },
          { label: 'Community', onSelect: () => navigate('community') },
        ],
        [{ label: 'Downloads', onSelect: () => navigate('downloads') }],
      ],
    },
    {
      id: 'friends',
      label: 'Friends',
      groups: [
        [
          { label: 'View Friends List', onSelect: () => openWindow('friends-list') },
          { label: 'Manage Friends', onSelect: () => navigate('friends') },
          { label: 'Add a Friend…', onSelect: () => openWindow('add-friend') },
        ],
        [
          statusItem('Online', 'online'),
          statusItem('Away', 'away'),
          statusItem('Invisible', 'invisible'),
          statusItem('Offline', 'offline'),
        ],
      ],
    },
    {
      id: 'games',
      label: 'Games',
      groups: [
        [{ label: 'View Games Library', onSelect: () => navigate('library') }],
        [
          { label: 'Activate a Product…', onSelect: () => openWindow('activate-product') },
          { label: 'Add a Non-Screw Game…', onSelect: () => openWindow('add-game') },
        ],
      ],
    },
    {
      id: 'help',
      label: 'Help',
      groups: [
        [{ label: 'Screw Support', onSelect: () => openWindow('support') }],
        [{ label: 'About Screw', onSelect: () => openWindow('about') }],
      ],
    },
  ]

  return {
    bar,
    account: [
      [
        { label: 'View My Profile', onSelect: () => navigate('profile') },
        { label: 'Account Details:', detail: account.login, onSelect: () => openWindow('account-details') },
        { label: 'Store Preferences', onSelect: () => openWindow('store-preferences') },
        { label: 'View My Wallet', onSelect: () => openWindow('wallet') },
      ],
      [
        { label: 'Change Account…', onSelect: () => openWindow('change-account') },
        { label: 'Sign Out of Account…', onSelect: () => openWindow('sign-out') },
      ],
    ],
    addGame: [
      [
        { label: 'Add a Non-Screw Game…', onSelect: () => openWindow('add-game') },
        { label: 'Activate a Product…', onSelect: () => openWindow('activate-product') },
      ],
      [{ label: 'Browse the Store', onSelect: () => navigate('store') }],
    ],
  }
}
