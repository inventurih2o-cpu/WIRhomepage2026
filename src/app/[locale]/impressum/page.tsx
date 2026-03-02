'use client'

import { Section } from '@/components/ui/Section'
import { CONTACT } from '@/lib/constants'
import { useTranslation } from '@/lib/TranslationContext'

export default function ImpressumPage() {
  const { t } = useTranslation()
  const imp = t.impressum

  return (
    <Section>
      <div className="mx-auto max-w-3xl prose prose-lg">
        <h1>{imp.title}</h1>

        <h2>{imp.section1Title}</h2>
        <p>
          {CONTACT.name}<br />
          {CONTACT.addressDetail}<br />
          {CONTACT.address}
        </p>

        <h2>{imp.section2Title}</h2>
        <p>{imp.section2Text}</p>

        <h2>{imp.section3Title}</h2>
        <p>
          E-Mail: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br />
          Telefon: <a href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a>
        </p>

        <h2>{imp.section4Title}</h2>
        <p>{imp.section4Text}</p>

        <h2>{imp.section5Title}</h2>
        <p>
          Rolf Stahlhofen<br />
          {CONTACT.addressDetail}<br />
          {CONTACT.address}
        </p>

        <h2>{imp.section6Title}</h2>
        <h3>{imp.section6Sub1Title}</h3>
        <p>{imp.section6Sub1Text}</p>
        <h3>{imp.section6Sub2Title}</h3>
        <p>{imp.section6Sub2Text}</p>
        <h3>{imp.section6Sub3Title}</h3>
        <p>{imp.section6Sub3Text}</p>
      </div>
    </Section>
  )
}
