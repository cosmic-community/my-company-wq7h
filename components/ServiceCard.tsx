import Link from 'next/link'
import { getMetafieldValue, imageUrl } from '@/lib/cosmic'
import type { Service } from '@/types'

export default function ServiceCard({ service }: { service: Service }) {
  const image = imageUrl(service.metadata?.image, 800, 500)
  const summary = getMetafieldValue(service.metadata?.summary)

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg"
    >
      {image && <img src={image} alt={service.title} width={400} height={250} className="aspect-[8/5] w-full object-cover" />}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-slate-900 group-hover:text-blue-700">{service.title}</h3>
        {summary && <p className="mt-2 text-slate-600">{summary}</p>}
        <span className="mt-auto pt-4 text-sm font-medium text-blue-700">Learn more →</span>
      </div>
    </Link>
  )
}