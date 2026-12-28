import React from 'react'

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex min-h-10 w-full items-center justify-between gap-4 text-left">
      {label}
      <span className={`flex h-5 w-9 shrink-0 items-center rounded-full px-0.5 transition-colors duration-150 ${checked ? 'bg-accent-strong' : 'bg-menu'}`}>
        <span className={`size-4 rounded-full bg-bright transition-transform duration-150 ease-out-strong ${checked ? 'translate-x-4' : ''}`} />
      </span>
    </button>
  )
}
