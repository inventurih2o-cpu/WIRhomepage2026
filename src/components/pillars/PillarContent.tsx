import { Section } from '@/components/ui/Section'

type ContentBlock = {
  icon: React.ReactNode
  title: string
  text: string
}

type PillarContentProps = {
  blocks: ContentBlock[]
}

export function PillarContent({ blocks }: PillarContentProps) {
  return (
    <Section>
      <div className="grid gap-10 md:grid-cols-2">
        {blocks.map((block) => (
          <div key={block.title} className="flex gap-5">
            <div className="flex-shrink-0">
              <div className="rounded-xl bg-primary-50 p-3">
                {block.icon}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold">{block.title}</h3>
              <p className="mt-2 text-text-secondary">{block.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
