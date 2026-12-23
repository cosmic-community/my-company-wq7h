import Link from 'next/link'

export default function CallToAction() {
  return (
    <section className="bg-blue-700">
      <div className="mx-auto max-w-4xl px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-white">Ready to start your next project?</h2>
        <p className="mt-3 text-blue-100">Tell us about your goals and we will help you plan the next step.</p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 transition-colors hover:bg-blue-50"
        >
          Contact us
        </Link>
      </div>
    </section>
  )
}