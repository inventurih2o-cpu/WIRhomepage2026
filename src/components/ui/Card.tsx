import Link from 'next/link'
import { cn } from '@/lib/utils'

type CardProps = {
  href?: string
  className?: string
  children: React.ReactNode
  hover?: boolean
}

export function Card({ href, className, children, hover = true }: CardProps) {
  const classes = cn(
    'rounded-2xl bg-white/45 backdrop-blur-sm p-6 md:p-8 shadow-sm border border-[rgba(0,207,255,0.2)]',
    hover && 'transition-all duration-300 hover:shadow-lg hover:-translate-y-1',
    className
  )

  if (href) {
    const isExternal = href.startsWith('http')
    return (
      <Link
        href={href}
        className={cn(classes, 'block')}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </Link>
    )
  }

  return <div className={classes}>{children}</div>
}
