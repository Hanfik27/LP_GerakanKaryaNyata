import { useEffect, useRef, useState } from 'react'
import { useInView, useMotionValue, useSpring } from 'framer-motion'

/**
 * useCounter
 * Animates a numeric value from 0 to `target` once the bound element
 * scrolls into view. Returns a ref to attach and the formatted display value.
 */
export function useCounter(target, { duration = 2, decimals = 0 } = {}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [display, setDisplay] = useState('0')

  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, {
    duration: duration * 1000,
    bounce: 0,
  })

  useEffect(() => {
    if (isInView) {
      motionValue.set(target)
    }
  }, [isInView, motionValue, target])

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      const formatted = new Intl.NumberFormat('id-ID', {
        maximumFractionDigits: decimals,
      }).format(Math.floor(latest))
      setDisplay(formatted)
    })
    return unsubscribe
  }, [springValue, decimals])

  return { ref, display }
}
