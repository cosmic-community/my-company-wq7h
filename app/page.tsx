import Link from 'next/link'
import { getCaseStudies, getServices, getTestimonials, imageUrl } from '@/lib/cosmic'
import ServiceCard from '@/components/ServiceCard'
import CaseStudyCard from '@/components/CaseStudyCard'
import TestimonialCard from '@/components/TestimonialCard'
import CallToAction from '@/components/CallToAction'

function SectionTitle({ title, href, label }: { title: string; href: string; label: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <h2 className="font-serif text-3xl font-semibold md:text-4xl">{title}</h2>
      <Link href={href} className="font-medium text-accent-dark hover:underline">{label} →</Link>
    </div>
  )
}

export default async function HomePage() {
  const [services, caseStudies, testimonials] = await Promise.all([
    getServices(),
    getCaseStudies(),
    getTestimonials(),
  ])
  const heroImage = imageUrl(caseStudies[0]?.metadata?.featured_image ?? services[0]?.metadata?.image, 1200, 1000)

  return (
    <>
      <section className="bg-ink text-white">
        <div className="container-page grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">Consulting that delivers</p>
            <h1 className="font-serif text-4xl font-semibold leading-tight md:text-6xl">Clear strategy. Practical results.</h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300">
              My Company partners with organizations to solve complex problems and turn plans into progress.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">Start a conversation</Link>
              <Link href="/case-studies" className="rounded-full border border-white/30 px-6 py-3 font-semibold hover:bg-white/10">See our work</Link>
            </div>
          </div>
          {heroImage && <img src={heroImage} alt="Our consulting work" width="600" height="500" className="aspect-[6/5] w-full rounded-3xl object-cover" />}
        </div>
      </section>

      {services.length > 0 && (
        <section className="container-page py-20">
          <SectionTitle title="What we do" href="/services" label="All services" />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
        </section>
      )}

      {caseStudies.length > 0 && (
        <section className="bg-white py-20">
          <div className="container-page">
            <SectionTitle title="Featured case studies" href="/case-studies" label="All case studies" />
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {caseStudies.slice(0, 3).map((study) => <CaseStudyCard key={study.id} caseStudy={study} />)}
            </div>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="container-page py-20">
          <SectionTitle title="What clients say" href="/testimonials" label="All testimonials" />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((item) => <TestimonialCard key={item.id} testimonial={item} />)}
          </div>
        </section>
      )}

      <CallToAction />
    </>
  )
}