import { getMetafieldValue, imageUrl } from '@/lib/cosmic'
import type { TeamMember } from '@/types'

export default function TeamCard({ member, compact = false }: { member: TeamMember; compact?: boolean }) {
  const photo = imageUrl(member.metadata?.photo, 600, 600)
  const jobTitle = getMetafieldValue(member.metadata?.job_title)
  const bio = getMetafieldValue(member.metadata?.bio)

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      {photo && <img src={photo} alt={member.title} width={300} height={300} className="aspect-square w-full object-cover" />}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-slate-900">{member.title}</h3>
        {jobTitle && <p className="text-sm font-medium text-blue-700">{jobTitle}</p>}
        {!compact && bio && <p className="mt-3 text-sm text-slate-600">{bio}</p>}
      </div>
    </article>
  )
}