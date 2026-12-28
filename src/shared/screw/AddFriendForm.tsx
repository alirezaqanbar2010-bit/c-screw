import React, { useState } from 'react'

const MY_CODE = '1659 6538 21'

/** Your friend code to hand out, and a field for someone else's. */
export function AddFriendForm() {
  const [code, setCode] = useState('')
  const [copied, setCopied] = useState(false)
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null)
  return (
    <div className="text-[13px]">
      <p className="text-muted">Your friend code</p>
      <div className="mt-1 flex items-center justify-between gap-3 bg-field py-1.5 pl-3 pr-1.5">
        <span className="select-all text-lg font-semibold tabular-nums text-link">{MY_CODE}</span>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(MY_CODE).then(
              () => setCopied(true),
              () => undefined,
            )
          }}
          className="h-8 rounded-xs bg-panel-raised px-3 text-bright hover:bg-panel-hover"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <form
        className="mt-4"
        onSubmit={(event) => {
          event.preventDefault()
          const digits = code.replace(/\D/g, '')
          if (digits.length < 8) return setResult({ ok: false, text: 'A friend code has at least 8 digits.' })
          if (digits === MY_CODE.replace(/\D/g, '')) return setResult({ ok: false, text: 'That’s your own code.' })
          setResult({ ok: true, text: `Invite sent to ${code.trim()}.` })
          setCode('')
        }}
      >
        <label className="text-muted" htmlFor="friend-code">
          A friend’s code
        </label>
        <div className="mt-1 flex gap-2">
          <input
            id="friend-code"
            inputMode="numeric"
            value={code}
            onChange={(event) => {
              setCode(event.target.value)
              setResult(null)
            }}
            className="h-9 min-w-0 flex-1 bg-field px-3 text-bright"
          />
          <button type="submit" className="h-9 whitespace-nowrap rounded-xs bg-accent-strong px-4 font-medium text-bright hover:brightness-115">
            Send invite
          </button>
        </div>
        {result && (
          <p role="status" className={`mt-2 ${result.ok ? 'text-ingame' : 'text-danger'}`}>
            {result.text}
          </p>
        )}
      </form>
    </div>
  )
}
