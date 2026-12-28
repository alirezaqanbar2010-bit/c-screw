import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

import { LOCKS_VAULT, type Game, type Stats } from '../../shared/screw/games'

export type LockGameHandle = {
  press: () => void
  /** A JPEG of what is on screen, or null where the browser refuses. */
  capture: () => string | null
}

type Props = {
  game: Game
  startLock: number
  showFps: boolean
  onReport: (change: Partial<Stats>) => void
}

/** The running game: a pick sweeps the dial; press as it crosses the notch. */
export const LockGame = forwardRef<LockGameHandle, Props>(function LockGame({ game, startLock, showFps, onReport }, ref) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const world = useRef<World>(newWorld(startLock))
  const live = useRef({ showFps, onReport })
  live.current = { showFps, onReport }

  const press = () => {
    const change = pressDial(world.current)
    if (change) live.current.onReport(change)
  }
  useImperativeHandle(ref, () => ({
    press,
    capture: () => {
      const source = canvas.current
      if (!source || !source.width) return null
      try {
        const copy = document.createElement('canvas')
        copy.width = 960
        copy.height = Math.round((960 * source.height) / source.width)
        copy.getContext('2d')?.drawImage(source, 0, 0, copy.width, copy.height)
        return copy.toDataURL('image/jpeg', 0.8)
      } catch {
        return null
      }
    },
  }))

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return
    const picture = new Image()
    picture.crossOrigin = 'anonymous'
    picture.src = game.id === 'locks' ? LOCKS_VAULT : (game.cover?.src ?? LOCKS_VAULT)
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let request = 0
    let last = performance.now()
    let fps = 60
    const frame = (now: number) => {
      const elapsed = Math.min(0.05, (now - last) / 1000)
      fps += (1000 / Math.max(1, now - last) - fps) * 0.05
      last = now
      const scale = Math.min(window.devicePixelRatio || 1, 1.5)
      const width = element.clientWidth
      const height = element.clientHeight
      if (element.width !== Math.round(width * scale) || element.height !== Math.round(height * scale)) {
        element.width = Math.round(width * scale)
        element.height = Math.round(height * scale)
      }
      const w = world.current
      w.pick += w.direction * (1.25 + w.lock * 0.12) * elapsed
      w.flash = Math.max(0, w.flash - elapsed * 3)
      context.setTransform(scale, 0, 0, scale, 0, 0)
      draw(context, width, height, w, picture, game, calm)
      if (live.current.showFps) {
        context.font = '600 13px "Noto Sans", sans-serif'
        context.textAlign = 'left'
        context.fillStyle = '#a3cf4a'
        context.fillText(`${Math.round(fps)} FPS`, 14, 24)
      }
      request = requestAnimationFrame(frame)
    }
    request = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(request)
  }, [game])

  return <canvas ref={canvas} aria-label={`${game.title}, running`} role="img" onPointerDown={press} className="absolute inset-0 size-full touch-none" />
})

type World = {
  lock: number
  /** Pins set on this lock. */
  set: number
  pick: number
  notch: number
  direction: 1 | -1
  streak: number
  slipped: boolean
  /** 1 fading to 0 after a press, coloured by `result`. */
  flash: number
  result: 'pin' | 'slip' | 'open'
}

const newWorld = (lock: number): World => ({
  lock,
  set: 0,
  pick: -Math.PI / 2,
  notch: 0.4,
  direction: 1,
  streak: 0,
  slipped: false,
  flash: 0,
  result: 'pin',
})

const pinsOf = (lock: number) => Math.min(12, lock + 2)
const reach = (lock: number) => Math.max(0.15, 0.27 - lock * 0.01)

function pressDial(w: World): Partial<Stats> {
  const away = Math.atan2(Math.sin(w.pick - w.notch), Math.cos(w.pick - w.notch))
  w.flash = 1
  if (Math.abs(away) > reach(w.lock) + 0.03) {
    w.result = 'slip'
    w.set = 0
    w.streak = 0
    w.slipped = true
    return { misses: 1 }
  }
  w.set += 1
  w.streak += 1
  w.direction = w.direction === 1 ? -1 : 1
  w.notch = w.pick + w.direction * (1.1 + Math.random() * 3.2)
  w.result = 'pin'
  const change: Partial<Stats> = { pins: 1, streak: w.streak }
  if (w.set >= pinsOf(w.lock)) {
    change.locks = 1
    if (!w.slipped) change.flawless = 1
    w.result = 'open'
    w.lock += 1
    w.set = 0
    w.slipped = false
  }
  return change
}

const COLORS = { pin: '#e9b65a', slip: '#e0564a', open: '#a3cf4a' }

function draw(c: CanvasRenderingContext2D, width: number, height: number, w: World, picture: HTMLImageElement, game: Game, calm: boolean) {
  c.fillStyle = '#0b0f14'
  c.fillRect(0, 0, width, height)
  let radius = Math.min(width * 0.34, height * 0.24, 170)
  const ready = picture.complete && picture.naturalWidth > 0
  if (ready && (game.id === 'locks' || !game.cover)) {
    // The vault's empty recess sits at the picture's centre, 73px of its 1376 across.
    const zoom = Math.max(width / 1376, height / 768, radius / 73)
    radius = Math.min(width * 0.36, 73 * zoom)
    const wide = 1376 * zoom
    const tall = 768 * zoom
    c.drawImage(picture, width / 2 - wide * 0.5015, height / 2 - tall * 0.499, wide, tall)
  } else if (ready && game.cover) {
    const [x, y, cw, ch] = game.cover.crop
    const tall = (width * ch) / cw
    c.globalAlpha = 0.35
    c.filter = 'blur(14px)'
    c.drawImage(picture, x, y, cw, ch, 0, (height - tall) / 2, width, tall)
    c.filter = 'none'
    c.globalAlpha = 1
  }

  const shake = !calm && w.result === 'slip' ? Math.sin(w.flash * 40) * w.flash * 6 : 0
  c.save()
  c.translate(width / 2 + shake, height / 2)
  c.fillStyle = 'rgb(8 11 15 / 0.88)'
  circle(c, radius * 0.98)
  c.fill()

  const track = radius * 0.8
  c.lineWidth = radius * 0.13
  c.strokeStyle = '#2b323b'
  circle(c, track)
  c.stroke()
  c.lineCap = 'round'
  c.strokeStyle = '#e9b65a'
  c.beginPath()
  c.arc(0, 0, track, w.notch - reach(w.lock), w.notch + reach(w.lock))
  c.stroke()
  if (w.flash > 0) {
    c.globalAlpha = w.flash
    c.lineWidth = 3
    c.strokeStyle = COLORS[w.result]
    circle(c, radius * 0.95)
    c.stroke()
    c.globalAlpha = 1
  }

  c.save()
  c.rotate(w.pick)
  c.lineWidth = 4
  c.strokeStyle = '#f4f6f8'
  c.beginPath()
  c.moveTo(track - radius * 0.14, 0)
  c.lineTo(track + radius * 0.14, 0)
  c.stroke()
  c.restore()

  c.textAlign = 'center'
  c.fillStyle = '#ffffff'
  c.font = `700 ${Math.round(radius * 0.5)}px "Noto Sans", sans-serif`
  c.fillText(String(pinsOf(w.lock) - w.set), 0, radius * 0.12)
  c.fillStyle = '#c3c8cf'
  c.font = `500 ${Math.max(12, Math.round(radius * 0.11))}px "Noto Sans", sans-serif`
  c.fillText(`pins left, lock ${w.lock}`, 0, radius * 0.35)
  c.restore()
}

function circle(c: CanvasRenderingContext2D, radius: number) {
  c.beginPath()
  c.arc(0, 0, radius, 0, Math.PI * 2)
}
