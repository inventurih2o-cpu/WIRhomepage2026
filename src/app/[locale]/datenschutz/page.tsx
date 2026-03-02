'use client'

import { Section } from '@/components/ui/Section'
import { CONTACT } from '@/lib/constants'
import { useTranslation } from '@/lib/TranslationContext'

export default function DatenschutzPage() {
  const { t } = useTranslation()
  const p = t.privacy

  return (
    <Section>
      <div className="mx-auto max-w-3xl prose prose-lg">
        <h1>{p.title}</h1>

        <h2>{p.section1Title}</h2>
        <h3>{p.section1Sub1Title}</h3>
        <p>{p.section1Sub1Text}</p>
        <h3>{p.section1Sub2Title}</h3>
        <p>{p.section1Sub2Text}</p>

        <h2>{p.section2Title}</h2>
        <p>
          {CONTACT.name}<br />
          {CONTACT.addressDetail}<br />
          {CONTACT.address}<br />
          E-Mail: {CONTACT.email}<br />
          Telefon: {CONTACT.phone}
        </p>

        <h2>{p.section3Title}</h2>
        <h3>{p.section3Sub1Title}</h3>
        <p>{p.section3Sub1Text}</p>
        <h3>{p.section3Sub2Title}</h3>
        <p>{p.section3Sub2Text}</p>
        <h3>{p.section3Sub3Title}</h3>
        <p>{p.section3Sub3Text}</p>

        <h2>{p.section4Title}</h2>
        <p>{p.section4Text}</p>

        <h2>{p.section5Title}</h2>
        <p>{p.section5Text}</p>

        <h2>{p.section6Title}</h2>
        <p>{p.section6Text}</p>
      </div>
    </Section>
  )
}
