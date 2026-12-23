import type { Metadata } from 'next'
import { getCaseStudies } from '@/lib/cosmic'
import PageHeader from '@/components/PageHeader'
import CaseStudyCard from '@/components/CaseStudyCard'
import CallToAction from '@/components/CallToAction'

export const metadata: Metadata = { title: 'Case Studies' }

export default async function CaseStudiesPage() {
  const studies = await getCaseStudies()

  return (
    <>
      <PageHeader title="Case studies" subtitle="How we have helped clients move forward." />
      <section className="container-page py-16">
        {studies.length === 0 ? (
          <p>No case studies published yet.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {studies.map((study) => <CaseStudyCard key={study.id} caseStudy={study} />)}
          </div>
        )}
      </section>
      <CallToAction />
    </>
  )
}