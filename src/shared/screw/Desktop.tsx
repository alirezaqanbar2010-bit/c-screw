import React from 'react'

import { SCREW_BACKGROUND, SCREW_LOGO } from './brand'
import { useShell } from './context'

/** What is left when the window is minimised or closed: the desktop and a way back in. */
export function Desktop() {
  const { setHidden } = useShell()
  return (
    <div
      className="absolute inset-0 z-50 flex flex-col justify-end bg-page bg-cover bg-center"
      style={{ backgroundImage: `url(${SCREW_BACKGROUND})` }}
    >
      <div className="flex h-12 items-center justify-center bg-chrome">
        <button
          type="button"
          autoFocus
          onClick={() => setHidden(false)}
          className="flex h-10 items-center gap-2.5 border-b-2 border-accent px-3 text-[13px] text-body transition-colors duration-150 hover:bg-chrome-hover hover:text-bright"
        >
          <img src={SCREW_LOGO} alt="" className="size-6" />
          Open Screw
        </button>
      </div>
    </div>
  )
}
