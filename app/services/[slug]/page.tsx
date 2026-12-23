// app/services/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCaseStudies, getMetafieldValue, getService, getTeam, imageUrl, isRelated } from '@/lib/cosmic'
import PageHeader from '@/components/PageHeader'
import RichText from '@/components/RichText'
import CaseStudyCard from '@/components/CaseStudyCard'
import TeamCard from '@/components/TeamCard'
import CallToAction from '@/components/CallToAction'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = await getService(slug)
  if (!service) return { title: 'Service not found' }
  return {
    title: service.title,
    description: getMetafieldValue(service.metadata?.summary),
    other: { 'cosmic-context': JSON.stringify({ object_id: service.id, object_type: service.type }) },
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = await getService(slug)
  if (!service) notFound()

  const [caseStudies, team] = await Promise.all([getCaseStudies(), getTeam()])
  const relatedStudies = caseStudies.filter((study) => isRelated(study.metadata?.service, service.id))
  const specialists = team.filter((member) => isRelated(member.metadata?.services, service.id))
  const image = imageUrl(service.metadata?.image, 2000, 900)

  return (
    <>
      <PageHeader eyebrow="Service" title={service.title} subtitle={getMetafieldValue(service.metadata?.summary)} />
      <article className="container-page py-16">
        {image && <img src={image} alt={service.title} width="1000" height="450" className="mb-12 aspect-[20/9] w-full rounded-3xl object-cover" />}
        <RichText content={getMetafieldValue(service.metadata?.description)} />
      </article>
      {relatedStudies.length > 0 && (
        <section className="container-page pb-16">
          <h2 className="mb-8 font-serif text-3xl font-semibold">Related case studies</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {relatedStudies.map((study) => <CaseStudyCard key={study.id} caseStudy={study} />)}
          </div>
        </section>
      )}
      {specialists.length > 0 && (
        <section className="container-page pb-16">
          <h2 className="mb-8 font-serif text-3xl font-semibold">Your specialists</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {specialists.map((member) => <TeamCard key={member.id} member={member} compact />)}
          </div>
        </section>
      )}
      <CallToAction />
    </>
  )
}