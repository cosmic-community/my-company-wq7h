import type { Metadata } from 'next'
import { getTeam } from '@/lib/cosmic'
import PageHeader from '@/components/PageHeader'
import TeamCard from '@/components/TeamCard'
import CallToAction from '@/components/CallToAction'

export const metadata: Metadata = { title: 'Our Team' }

export default async function TeamPage() {
  const team = await getTeam()

  return (
    <>
      <PageHeader title="Meet the team" subtitle="The people behind the work." />
      <section className="container-page py-16">
        {team.length === 0 ? (
          <p>No team members published yet.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => <TeamCard key={member.id} member={member} />)}
          </div>
        )}
      </section>
      <CallToAction />
    </>
  )
}