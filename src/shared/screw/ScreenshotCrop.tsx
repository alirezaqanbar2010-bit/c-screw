import React from 'react'

type Props = {
  src: string
  /** The screenshot's full pixel size. */
  size: [width: number, height: number]
  /** The part of it to show, in its pixels. */
  crop: [x: number, y: number, width: number, height: number]
  alt?: string
  className?: string
}

/** Shows one region of a larger image, filling its own box. */
export function ScreenshotCrop({ src, size, crop, alt = '', className = '' }: Props) {
  return (
    <svg
      viewBox={crop.join(' ')}
      preserveAspectRatio="xMidYMid slice"
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={`block ${className}`}
    >
      <image href={src} width={size[0]} height={size[1]} />
    </svg>
  )
}
