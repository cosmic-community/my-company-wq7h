import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Testimonial } from '@/types'

export default function TestimonialCard({ testimonial, hideLink = false }: { testimonial: Testimonial; hideLink?: boolean }) {
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const name = getMetafieldValue(testimonial.metadata?.client_name) || testimonial.title
  const role = getMetafieldValue(testimonial.metadata?.client_role)
  const caseStudy = testimonial.metadata?.case_study

  return (
    <figure className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-8">
      {quote && <blockquote className="text-lg leading-relaxed text-slate-700">“{quote}”</blockquote>}
      <figcaption className="mt-auto pt-6">
        <p className="font-semibold text-slate-900">{name}</p>
        {role && <p className="text-sm text-slate-500">{role}</p>}
        {!hideLink && typeof caseStudy === 'object' && caseStudy?.slug && (
          <Link href={`/case-studies/${caseStudy.slug}`} className="mt-3 inline-block text-sm font-medium text-blue-700 hover:underline">
            View case study →
          </Link>
        )}
      </figcaption>
    </figure>
  )
}