import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="font-serif text-4xl font-semibold">Page not found</h1>
      <Link href="/" className="btn-primary mt-8 inline-block">Back home</Link>
    </div>
  )
}