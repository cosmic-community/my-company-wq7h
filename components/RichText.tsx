function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith('**') && part.endsWith('**') ? <strong key={index}>{part.slice(2, -2)}</strong> : part
  )
}

export default function RichText({ content }: { content?: string }) {
  if (!content) return null

  const styles = 'space-y-4 text-lg leading-relaxed text-slate-700'

  if (/<\/?[a-z][^>]*>/i.test(content)) {
    return (
      <div
        className={`${styles} [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:text-xl [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6`}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    )
  }

  const blocks = content
    .replace(/\r\n/g, '\n')
    .replace(/^(#{1,6} .*)$/gm, '\n$1\n')
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)

  return (
    <div className={styles}>
      {blocks.map((block, index) => {
        if (/^#{1,6} /.test(block)) {
          return (
            <h2 key={index} className="pt-2 text-2xl font-bold text-slate-900">
              {renderInline(block.replace(/^#{1,6} /, ''))}
            </h2>
          )
        }
        const lines = block.split('\n')
        if (lines.every((line) => /^[-*] /.test(line))) {
          return (
            <ul key={index} className="list-disc space-y-1 pl-6">
              {lines.map((line, lineIndex) => (
                <li key={lineIndex}>{renderInline(line.slice(2))}</li>
              ))}
            </ul>
          )
        }
        return <p key={index}>{renderInline(block)}</p>
      })}
    </div>
  )
}