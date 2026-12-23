'use client'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="font-serif text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-3 text-slate-600">We couldn&apos;t load this page.</p>
      <button onClick={reset} className="btn-primary mt-8">Try again</button>
    </div>
  )
}