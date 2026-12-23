// app/case-studies/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCaseStudy, getMetafieldValue, getTeam, getTestimonials, imageUrl, isRelated, toList } from '@/lib/cosmic'
import type { Service, TeamMember } from '@/types'
import PageHeader from '@/components/PageHeader'
import RichText from '@/components/RichText'
import TeamCard from '@/components/TeamCard'
import TestimonialCard from '@/components/TestimonialCard'
import CallToAction from '@/components/CallToAction'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = await getCaseStudy(slug)
  if (!study) return { title: 'Case study not found' }
  return {
    title: study.title,
    description: getMetafieldValue(study.metadata?.summary),
    other: { 'cosmic-context': JSON.stringify({ object_id: study.id, object_type: study.type }) },
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const study = await getCaseStudy(slug)
  if (!study) notFound()

  const [allTeam, testimonials] = await Promise.all([getTeam(), getTestimonials()])
  const services = toList<Service>(study.metadata?.service)
  // Use full team records so photos and titles are always available
  const team = toList<TeamMember>(study.metadata?.team).map(
    (member) => allTeam.find((full) => full.id === member.id) ?? member
  )
  const quotes = testimonials.filter((item) => isRelated(item.metadata?.case_study, study.id))
  const image = imageUrl(study.metadata?.featured_image, 2000, 900)
  const client = getMetafieldValue(study.metadata?.client_name)

  return (
    <>
      <PageHeader eyebrow={client || 'Case study'} title={study.title} subtitle={getMetafieldValue(study.metadata?.summary)} />
      <div className="container-page py-16">
        {image && <img src={image} alt={study.title} width="1000" height="450" className="mb-12 aspect-[20/9] w-full rounded-3xl object-cover" />}
        <div className="grid gap-12 lg:grid-cols-3">
          <article className="lg:col-span-2">
            <RichText content={getMetafieldValue(study.metadata?.story)} />
          </article>
          <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
            {client && (
              <>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Client</h2>
                <p className="mb-6 mt-1 font-medium">{client}</p>
              </>
            )}
            {services.length > 0 && (
              <>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Service</h2>
                <ul className="mt-2 space-y-2">
                  {services.map((service) => (
                    <li key={service.id}>
                      <Link href={`/services/${service.slug}`} className="font-medium text-accent-dark hover:underline">{service.title} →</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </aside>
        </div>
        {team.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-8 font-serif text-3xl font-semibold">The team</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member) => <TeamCard key={member.id} member={member} compact />)}
            </div>
          </section>
        )}
        {quotes.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-8 font-serif text-3xl font-semibold">Client feedback</h2>
            <div className="grid gap-8 md:grid-cols-2">
              {quotes.map((item) => <TestimonialCard key={item.id} testimonial={item} hideLink />)}
            </div>
          </section>
        )}
      </div>
      <CallToAction />
    </>
  )
}