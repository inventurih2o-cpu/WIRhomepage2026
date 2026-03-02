'use client'

import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Calendar, ArrowRight } from 'lucide-react'
import { useTranslation } from '@/lib/TranslationContext'

export function LatestNews() {
  const { t, locale } = useTranslation()
  const localePath = (href: string) => `/${locale}${href}`

  const news = [
    {
      slug: 'omaze',
      title: t.home.newsItem1Title,
      excerpt: t.home.newsItem1Excerpt,
      date: '2026-02-15',
      href: 'https://waterisright.org/news-en/omaze/',
    },
    {
      slug: 'udo-lindenberg-udopium-tour-2022',
      title: t.home.newsItem2Title,
      excerpt: t.home.newsItem2Excerpt,
      date: '2022-06-01',
      href: 'https://waterisright.org/news/wir-auf-udo-lindenbergs-upodium-live-tour-2022/',
    },
    {
      slug: 'wacken-open-air-2019',
      title: t.home.newsItem3Title,
      excerpt: t.home.newsItem3Excerpt,
      date: '2019-08-01',
      href: 'https://waterisright.org/news/wir-at-wacken-open-air-2019/',
    },
  ]

  const dateLocaleMap: Record<string, string> = {
    de: 'de-DE',
    en: 'en-US',
    fr: 'fr-FR',
    sw: 'sw-KE',
  }

  return (
    <Section background="light">
      <SectionHeading
        title={t.home.newsTitle}
        subtitle={t.home.newsSubtitle}
      />

      <div className="grid gap-8 md:grid-cols-3">
        {news.map((item) => (
          <Card key={item.slug} href={item.href}>
            <div className="mb-4 aspect-video rounded-lg bg-gradient-to-br from-primary-light/30 to-primary/20" />
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <Calendar className="h-3.5 w-3.5" />
              {new Date(item.date).toLocaleDateString(dateLocaleMap[locale] || 'de-DE', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </div>
            <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-text-secondary">{item.excerpt}</p>
            <div className="mt-4 text-sm font-semibold text-primary">
              {t.home.readMore} &rarr;
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button href={localePath('/news')} variant="outline" className="gap-2">
          {t.home.allProjectsNews} <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </Section>
  )
}
