import { useEffect, useLayoutEffect } from 'react'

/** useLayoutEffect in the browser, useEffect while prerendering (where neither runs) */
export const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
