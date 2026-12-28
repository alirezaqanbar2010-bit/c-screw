import React from 'react'

import { OverlaySettingsForm } from '../../../../shared/screw/OverlaySettingsForm'

export function SettingsPanel() {
  return (
    <div className="mt-3 min-h-0 flex-1 overflow-y-auto px-4 pb-5">
      <OverlaySettingsForm />
    </div>
  )
}
