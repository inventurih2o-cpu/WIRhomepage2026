'use client'

import { motion } from 'framer-motion'

type PillarHeroProps = {
  icon: React.ReactNode
  title: string
  subtitle: string
  description: string
  gradient: string
}

export function PillarHero({ icon, title, subtitle, description, gradient }: PillarHeroProps) {
  return (
    <section className={`relative overflow-hidden ${gradient} py-24 md:py-32`}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="inline-flex rounded-2xl bg-white/15 p-4 backdrop-blur-sm">
            {icon}
          </div>

          <h1 className="mt-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          <p className="mt-3 text-xl font-medium text-white/80">
            {subtitle}
          </p>

          <p className="mt-6 max-w-2xl text-lg text-white/70">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
