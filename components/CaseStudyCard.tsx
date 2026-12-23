import Link from 'next/link'
import { getMetafieldValue, imageUrl } from '@/lib/cosmic'
import type { CaseStudy } from '@/types'

export default function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const image = imageUrl(caseStudy.metadata?.featured_image, 800, 500)
  const client = getMetafieldValue(caseStudy.metadata?.client_name)
  const summary = getMetafieldValue(caseStudy.metadata?.summary)

  return (
    <Link
      href={`/case-studies/${caseStudy.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg"
    >
      {image && <img src={image} alt={caseStudy.title} width={400} height={250} className="aspect-[8/5] w-full object-cover" />}
      <div className="flex flex-1 flex-col p-6">
        {client && <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">{client}</p>}
        <h3 className="mt-1 text-xl font-semibold text-slate-900 group-hover:text-blue-700">{caseStudy.title}</h3>
        {summary && <p className="mt-2 text-slate-600">{summary}</p>}
        <span className="mt-auto pt-4 text-sm font-medium text-blue-700">Read case study →</span>
      </div>
    </Link>
  )
}