'use client'

import { useEffect, useRef, useState } from 'react'
import { formatNumber } from '@/lib/utils'

type AnimatedCounterProps = {
  end: number
  duration?: number
  suffix?: string
  prefix?: string
  label: string
}

export function AnimatedCounter({ end, duration = 2000, suffix = '', prefix = '', label }: AnimatedCounterProps) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const startTime = performance.now()

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * end))

            if (progress < 1) {
              requestAnimationFrame(animate)
            }
          }

          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration, hasAnimated])

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl font-bold text-primary md:text-5xl">
        {prefix}{formatNumber(count)}{suffix}
      </div>
      <div className="mt-2 text-sm font-medium text-text-secondary uppercase tracking-wide">
        {label}
      </div>
    </div>
  )
}
