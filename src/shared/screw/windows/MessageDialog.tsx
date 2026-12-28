import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

import type { WindowId } from '../context'

/** A short message with OK: what a window id shows until it has its own component. */
export function MessageDialog({ id, onClose }: { id: WindowId; onClose: () => void }) {
  const reduced = useReducedMotion()
  const { title, message = 'This isn’t available yet.' } = MESSAGES[id]
  return (
    <div className="pointer-events-auto absolute inset-0 flex items-center justify-center bg-black/70 p-4">
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        initial={reduced ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
        className="w-full max-w-md bg-panel p-6 shadow-window"
      >
        <h2 className="text-xl font-bold text-bright">{title}</h2>
        <p className="mt-2 text-sm text-body">{message}</p>
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="h-8 min-w-28 rounded-xs bg-accent-strong px-5 text-sm font-medium text-bright transition-[filter] duration-150 hover:brightness-115"
          >
            OK
          </button>
        </div>
      </motion.div>
    </div>
  )
}

const MESSAGES: Record<WindowId, { title: string; message?: string }> = {
  'friends-list': { title: 'Friends & Chat' },
  chat: { title: 'Chat' },
  'add-friend': { title: 'Add a Friend' },
  'change-account': { title: 'Change account' },
  'sign-out': { title: 'Sign out' },
  exit: { title: 'Exit Screw' },
  settings: { title: 'Settings' },
  'check-updates': { title: 'Screw client updates', message: 'Your Screw client is up to date.' },
  'restore-backup': { title: 'Restore game backup', message: 'No game backups were found on this computer.' },
  'account-details': { title: 'Account details' },
  'store-preferences': { title: 'Store preferences' },
  wallet: { title: 'Wallet' },
  'add-game': { title: 'Add a non-Screw game' },
  'activate-product': { title: 'Activate a product' },
  'whats-new': { title: 'What’s new', message: 'There’s no news right now.' },
  support: { title: 'Screw Support' },
  about: { title: 'About Screw', message: 'Screw is a desktop launcher for your games and friends.' },
}
