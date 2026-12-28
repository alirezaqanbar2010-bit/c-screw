import { Award, BookOpen, Images, Info, MessagesSquare, Pencil, Settings, Users } from 'lucide-react'

import { Achievements } from './panels/Achievements'
import { AddFriendPanel, ChatPanel, FriendsPanel, ProfilePanel } from './panels/Social'
import { Guides } from './panels/Guides'
import { Notes } from './panels/Notes'
import { Overview } from './panels/Overview'
import { Screenshots } from './panels/Screenshots'
import { SettingsPanel } from './panels/SettingsPanel'
import type { PanelEntry, PanelId } from './types'

/**
 * Every overlay panel, in dock order. To add a feature: add its id to PanelId,
 * write a component that takes `api`, and list it here. The dock, window,
 * dragging, pinning and stacking come with it.
 */
export const panels: PanelEntry[] = [
  { id: 'overview', label: 'Game overview', icon: Info, box: { x: 24, y: 0, width: 292, height: 548 }, Component: Overview },
  { id: 'achievements', label: 'Achievements', icon: Award, box: { x: 606, y: 196, width: 420, height: 352 }, Component: Achievements },
  { id: 'notes', label: 'Notes', icon: Pencil, box: { x: 344, y: 0, width: 440, height: 330 }, Component: Notes },
  { id: 'guides', label: 'Guides', icon: BookOpen, box: { x: 380, y: 60, width: 460, height: 420 }, Component: Guides },
  { id: 'chat', label: 'Chat', icon: MessagesSquare, box: { x: 610, y: 90, width: 420, height: 400 }, Component: ChatPanel },
  { id: 'screenshots', label: 'Screenshots', icon: Images, box: { x: 350, y: 40, width: 520, height: 440 }, Component: Screenshots },
  { id: 'friends', label: 'Friends', icon: Users, box: { x: 1050, y: 0, width: 291, height: 548 }, Component: FriendsPanel },
  { id: 'settings', label: 'Overlay settings', icon: Settings, box: { x: 470, y: 20, width: 420, height: 500 }, Component: SettingsPanel },
  { id: 'profile', label: 'Profile', box: { x: 680, y: 40, width: 350, height: 400 }, Component: ProfilePanel },
  { id: 'add-friend', label: 'Add a friend', box: { x: 640, y: 80, width: 390, height: 300 }, Component: AddFriendPanel },
]

/** What opens with the overlay the first time, back to front. */
export const firstOpen: PanelId[] = ['notes', 'achievements', 'friends', 'overview']
