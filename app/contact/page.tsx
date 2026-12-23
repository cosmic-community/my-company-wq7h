import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
  const email = process.env.CONTACT_EMAIL

  return (
    <>
      <PageHeader title="Let's talk" subtitle="Tell us about your goals and where you need support." />
      <section className="container-page py-16">
        <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 text-center shadow-sm md:p-12">
          <h2 className="font-serif text-2xl font-semibold">Start a conversation</h2>
          {email ? (
            <>
              <p className="mt-4 text-slate-600">Email us with a short description of your project.</p>
              <a href={`mailto:${email}`} className="btn-primary mt-8 inline-block break-all">{email}</a>
            </>
          ) : (
            <>
              <p className="mt-4 text-slate-600">Our contact details are coming soon. In the meantime, explore our services.</p>
              <Link href="/services" className="btn-primary mt-8 inline-block">View services</Link>
            </>
          )}
        </div>
      </section>
    </>
  )
}