import { cn } from '@/lib/utils'

type SectionProps = {
  id?: string
  className?: string
  children: React.ReactNode
  background?: 'white' | 'light' | 'dark' | 'primary' | 'water'
}

export function Section({ id, className, children, background = 'white' }: SectionProps) {
  const backgrounds = {
    white: 'bg-surface',
    light: 'bg-water',
    dark: 'bg-text-primary text-white',
    primary: 'bg-primary text-white',
    water: 'bg-water',
  }

  return (
    <section id={id} className={cn('py-16 md:py-24', backgrounds[background], className)}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">{children}</div>
    </section>
  )
}
