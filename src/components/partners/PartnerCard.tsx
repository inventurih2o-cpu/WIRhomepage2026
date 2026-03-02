import type { Partner } from '@/lib/types'
import { ExternalLink, Building2 } from 'lucide-react'

type PartnerCardProps = {
  partner: Partner
}

export function PartnerCard({ partner }: PartnerCardProps) {
  return (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col items-center rounded-2xl bg-white p-6 shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
    >
      <div className="flex h-24 w-full items-center justify-center rounded-xl bg-gray-50 px-4">
        <Building2 className="h-12 w-12 text-gray-300 transition-colors group-hover:text-primary" />
        {/* When real logos are available:
        <Image src={partner.logo} alt={partner.name} width={120} height={60} className="object-contain" /> */}
      </div>

      <h3 className="mt-4 text-center text-lg font-bold group-hover:text-primary">
        {partner.name}
      </h3>

      {partner.description && (
        <p className="mt-2 text-center text-sm text-text-secondary">
          {partner.description}
        </p>
      )}

      <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
        Website besuchen <ExternalLink className="h-3 w-3" />
      </div>
    </a>
  )
}
