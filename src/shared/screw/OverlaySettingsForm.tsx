import React, { type ReactNode } from 'react'

import { usePlayer, type OverlayShortcut, type ScreenshotKey } from './player'
import { Toggle } from './Toggle'

/** The in-game overlay's settings: the same form in the overlay and in Settings. */
export function OverlaySettingsForm() {
  const { overlay, setOverlay } = usePlayer()
  return (
    <div className="space-y-5 text-[13px]">
      <Section title="Shortcuts">
        <Row label="Open or close the overlay">
          <Select value={overlay.shortcut} options={['Shift+Tab', 'Shift+`', 'Shift+O']} label="Overlay shortcut" onChange={(value) => setOverlay({ shortcut: value as OverlayShortcut })} />
        </Row>
        <Row label="Take a screenshot">
          <Select value={overlay.screenshotKey} options={['F9', 'F10', 'P']} label="Screenshot key" onChange={(value) => setOverlay({ screenshotKey: value as ScreenshotKey })} />
        </Row>
      </Section>
      <Section title="Notify me while playing">
        <Toggle label="New messages" checked={overlay.notifyMessages} onChange={(notifyMessages) => setOverlay({ notifyMessages })} />
        <Toggle label="Unlocked achievements" checked={overlay.notifyAchievements} onChange={(notifyAchievements) => setOverlay({ notifyAchievements })} />
        <Toggle label="Saved screenshots" checked={overlay.notifyScreenshots} onChange={(notifyScreenshots) => setOverlay({ notifyScreenshots })} />
      </Section>
      <Section title="Look">
        <Row label="Panel opacity">
          <Slider label="Panel opacity" min={70} value={overlay.panelOpacity} onChange={(panelOpacity) => setOverlay({ panelOpacity })} />
        </Row>
        <Row label="Dim the game">
          <Slider label="Dim the game" min={40} value={overlay.dim} max={90} onChange={(dim) => setOverlay({ dim })} />
        </Row>
        <Toggle label="Show frame rate in game" checked={overlay.showFps} onChange={(showFps) => setOverlay({ showFps })} />
      </Section>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="mb-1 border-b border-chrome-line pb-1.5 font-semibold text-bright">{title}</h3>
      {children}
    </section>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-h-10 items-center justify-between gap-4">
      <span>{label}</span>
      {children}
    </div>
  )
}

function Select({ value, options, label, onChange }: { value: string; options: string[]; label: string; onChange: (value: string) => void }) {
  return (
    <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)} className="h-8 w-28 bg-panel-raised px-2 text-bright">
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  )
}

function Slider({ label, value, min, max = 100, onChange }: { label: string; value: number; min: number; max?: number; onChange: (value: number) => void }) {
  return (
    <span className="flex items-center gap-2">
      <input type="range" aria-label={label} min={min} max={max} step={5} value={value} onChange={(event) => onChange(Number(event.target.value))} className="w-24 accent-accent" />
      <span className="w-9 text-right tabular-nums text-muted">{value}%</span>
    </span>
  )
}
