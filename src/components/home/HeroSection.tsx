'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { ChevronDown, Droplets } from 'lucide-react'
import { useTranslation } from '@/lib/TranslationContext'

export function HeroSection() {
  const { t, locale } = useTranslation()
  const localePath = (href: string) => `/${locale}${href}`

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Fullscreen Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero/hero-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a3d6b]/85 via-[#0a3d6b]/65 to-[#0077B6]/40" />

      {/* Blob decorations */}
      <div className="blob-decoration blob-decoration-1 absolute opacity-[0.12]" style={{ background: '#00cfff' }} />
      <div className="blob-decoration blob-decoration-2 absolute opacity-[0.08]" style={{ background: '#90E0EF' }} />

      {/* Dot pattern overlay */}
      <div className="dot-pattern absolute right-0 top-0 h-64 w-64 opacity-[0.12]" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
            <Droplets className="h-4 w-4" />
            {t.home.heroBadge}
          </div>

          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl">
            {t.home.heroTitle}{' '}
            <span className="text-primary-light">{t.home.heroTitleHighlight}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-white/80 sm:text-xl">
            {t.home.heroDescription}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href={localePath('/spenden')} size="lg" variant="secondary">
              {t.home.heroCTA1}
            </Button>
            <Button
              href={localePath('/#mission')}
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary-dark"
            >
              {t.home.heroCTA2}
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:max-w-2xl"
        >
          {[
            { value: t.home.stat1Value, label: t.home.stat1Label },
            { value: t.home.stat2Value, label: t.home.stat2Label },
            { value: t.home.stat3Value, label: t.home.stat3Label },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-white/15 px-4 py-3 text-center backdrop-blur-md border border-white/20"
            >
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-white/70">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll-Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-8 w-8 text-white/60" />
        </motion.div>
      </motion.div>
    </section>
  )
}
