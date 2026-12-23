import type { Metadata } from 'next'
import { getServices } from '@/lib/cosmic'
import PageHeader from '@/components/PageHeader'
import ServiceCard from '@/components/ServiceCard'
import CallToAction from '@/components/CallToAction'

export const metadata: Metadata = { title: 'Services' }

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <>
      <PageHeader title="Our services" subtitle="Focused expertise for the challenges that matter most." />
      <section className="container-page py-16">
        {services.length === 0 ? (
          <p>No services published yet.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => <ServiceCard key={service.id} service={service} />)}
          </div>
        )}
      </section>
      <CallToAction />
    </>
  )
}