export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-accent" />
      <span className="sr-only">Loading</span>
    </div>
  )
}