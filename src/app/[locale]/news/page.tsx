'use client'

import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Calendar, ExternalLink } from 'lucide-react'
import { useTranslation } from '@/lib/TranslationContext'

export default function NewsPage() {
  const { t, locale } = useTranslation()
  const n = t.news

  const dateLocaleMap: Record<string, string> = {
    de: 'de-DE',
    en: 'en-US',
    fr: 'fr-FR',
    sw: 'sw-KE',
  }

  const articles = [
    {
      slug: 'omaze',
      title: n.omaze.title,
      excerpt: n.omaze.excerpt,
      body: n.omaze.body,
      date: '2026-02-15',
      href: 'https://waterisright.org/news-en/omaze/',
      highlight: true,
    },
    {
      slug: 'udo-lindenberg-udopium-tour-2022',
      title: n.udopium.title,
      excerpt: n.udopium.excerpt,
      body: n.udopium.body,
      date: '2022-06-01',
      href: 'https://waterisright.org/news/wir-auf-udo-lindenbergs-upodium-live-tour-2022/',
    },
    {
      slug: 'wacken-open-air-2019',
      title: n.wacken.title,
      excerpt: n.wacken.excerpt,
      body: n.wacken.body,
      date: '2019-08-01',
      href: 'https://waterisright.org/news/wir-at-wacken-open-air-2019/',
    },
  ]

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString(dateLocaleMap[locale] || 'de-DE', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })

  return (
    <>
      <Section>
        <SectionHeading title={n.pageTitle} subtitle={n.pageSubtitle} />

        {/* Omaze Highlight */}
        <Card className="mb-12 border-2 border-primary/30 bg-gradient-to-br from-primary-50/50 to-white">
          <div className="grid gap-6 md:grid-cols-[1fr,auto]">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {n.highlightBadge}
              </div>
              <div className="mb-2 flex items-center gap-2 text-xs text-text-secondary">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(articles[0].date)}
              </div>
              <h2 className="text-2xl font-bold text-text-primary md:text-3xl">
                {articles[0].title}
              </h2>
              <p className="mt-3 text-text-secondary">{articles[0].body}</p>
              <a
                href={articles[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                {n.readOriginal} <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Card>

        {/* Weitere News */}
        <div className="grid gap-8 md:grid-cols-2">
          {articles.slice(1).map((article) => (
            <Card key={article.slug}>
              <div className="mb-2 flex items-center gap-2 text-xs text-text-secondary">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(article.date)}
              </div>
              <h3 className="text-xl font-bold">{article.title}</h3>
              <p className="mt-2 text-sm text-text-secondary">{article.body}</p>
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                {n.readOriginal} <ExternalLink className="h-4 w-4" />
              </a>
            </Card>
          ))}
        </div>
      </Section>
    </>
  )
}
