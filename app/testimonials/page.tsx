import type { Metadata } from 'next'
import { getTestimonials } from '@/lib/cosmic'
import PageHeader from '@/components/PageHeader'
import TestimonialCard from '@/components/TestimonialCard'
import CallToAction from '@/components/CallToAction'

export const metadata: Metadata = { title: 'Testimonials' }

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <>
      <PageHeader title="Testimonials" subtitle="In our clients' words." />
      <section className="container-page py-16">
        {testimonials.length === 0 ? (
          <p>No testimonials published yet.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item) => <TestimonialCard key={item.id} testimonial={item} />)}
          </div>
        )}
      </section>
      <CallToAction />
    </>
  )
}