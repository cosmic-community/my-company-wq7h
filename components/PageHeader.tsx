interface PageHeaderProps {
  title: string
  description?: string
  subtitle?: string
  eyebrow?: string
  children?: React.ReactNode
}

export default function PageHeader({ title, description, subtitle, eyebrow, children }: PageHeaderProps) {
  const text = description || subtitle

  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-16">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">{eyebrow}</p>}
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-lg text-slate-600">{text}</p>}
        {children}
      </div>
    </section>
  )
}