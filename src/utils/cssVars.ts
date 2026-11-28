import type { CSSProperties } from 'react'

/** Exposes a list position as `--i`, for staggered CSS animation delays */
export const indexStyle = (index: number) => ({ '--i': index }) as CSSProperties
