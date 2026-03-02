import type { TeamMember } from '@/lib/types'
import { User } from 'lucide-react'

type TeamMemberCardProps = {
  member: TeamMember
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <div className="group rounded-2xl bg-white p-6 shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-lg">
      <div className="relative mx-auto h-48 w-48 overflow-hidden rounded-2xl bg-gradient-to-br from-primary-light/30 to-primary/20">
        <div className="flex h-full items-center justify-center">
          <User className="h-16 w-16 text-primary/40" />
        </div>
        {/* When real images are available:
        <Image src={member.image} alt={member.name} fill className="object-cover" /> */}
      </div>

      <div className="mt-6 text-center">
        <h3 className="text-xl font-bold">{member.name}</h3>
        <p className="mt-1 text-sm font-medium text-primary">{member.roleDE}</p>
        <p className="mt-0.5 text-xs text-text-secondary">{member.role}</p>
        {member.bio && (
          <p className="mt-3 text-sm text-text-secondary">{member.bio}</p>
        )}
      </div>
    </div>
  )
}
