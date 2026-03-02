import type { TeamMember } from '@/lib/types'
import { User } from 'lucide-react'

type AmbassadorCardProps = {
  member: TeamMember
}

export function AmbassadorCard({ member }: AmbassadorCardProps) {
  return (
    <div className="group flex flex-col items-center rounded-xl bg-white p-4 shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md">
      <div className="h-24 w-24 overflow-hidden rounded-xl bg-gradient-to-br from-secondary/20 to-amber-100">
        <div className="flex h-full items-center justify-center">
          <User className="h-10 w-10 text-secondary/40" />
        </div>
      </div>
      <h4 className="mt-3 text-sm font-bold text-center">{member.name}</h4>
      <p className="text-xs text-text-secondary">{member.roleDE}</p>
    </div>
  )
}
