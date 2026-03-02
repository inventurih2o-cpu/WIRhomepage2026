'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const TOTAL_DROPS = 120
const DONOR_COUNT = 1247

function generateDropPositions(count: number) {
  const positions: { x: number; y: number; size: number; delay: number; opacity: number }[] = []

  for (let i = 0; i < count; i++) {
    // Tree-shaped distribution: wider at bottom, narrower at top
    const progress = i / count
    const yBase = 10 + progress * 80 // 10% to 90% height
    const maxWidth = 10 + (1 - progress) * 40 // Narrower at top
    const xCenter = 50
    const xOffset = (Math.random() - 0.5) * maxWidth
    const x = xCenter + xOffset

    positions.push({
      x,
      y: yBase + (Math.random() - 0.5) * 5,
      size: 4 + Math.random() * 8,
      delay: Math.random() * 2,
      opacity: 0.4 + Math.random() * 0.6,
    })
  }

  return positions
}

export function WaterDropTree() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const [drops] = useState(() => generateDropPositions(TOTAL_DROPS))

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 md:p-10">
      <h3 className="text-2xl font-bold text-center">
        Unser Spendenbaum
      </h3>
      <p className="mt-2 text-center text-text-secondary">
        Jeder Tropfen steht für einen Spender. Gemeinsam wachsen wir.
      </p>

      {/* SVG Tree */}
      <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-xl bg-gradient-to-b from-sky-50 to-blue-50">
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Trunk */}
          <rect x="47" y="85" width="6" height="15" rx="2" fill="#8B6914" opacity="0.6" />

          {/* Ground */}
          <ellipse cx="50" cy="97" rx="20" ry="3" fill="#2D6A4F" opacity="0.15" />

          {/* Water drops */}
          {visible && drops.map((drop, i) => (
            <motion.g
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: drop.opacity, scale: 1 }}
              transition={{
                duration: 0.5,
                delay: drop.delay,
                ease: 'easeOut',
              }}
            >
              <circle
                cx={drop.x}
                cy={drop.y}
                r={drop.size / 2}
                fill="#0077B6"
                opacity={drop.opacity}
              />
              {/* Highlight */}
              <circle
                cx={drop.x - drop.size * 0.12}
                cy={drop.y - drop.size * 0.12}
                r={drop.size * 0.15}
                fill="white"
                opacity={0.5}
              />
            </motion.g>
          ))}
        </svg>
      </div>

      {/* Counter */}
      <div className="mt-6 text-center">
        <div className="text-3xl font-bold text-primary">
          {DONOR_COUNT.toLocaleString('de-DE')}
        </div>
        <div className="text-sm text-text-secondary">Tropfen bereits gesammelt</div>
      </div>
    </div>
  )
}
