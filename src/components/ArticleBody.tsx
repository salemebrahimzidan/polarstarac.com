function blocksFrom(text: string) {
  const blocks: string[] = []
  let current: string[] = []
  const flush = () => {
    if (current.length) blocks.push(current.join('\n'))
    current = []
  }
  for (const line of text.trim().split('\n')) {
    if (line.startsWith('## ') || line.startsWith('### ')) {
      flush()
      blocks.push(line)
      continue
    }
    if (!line.trim()) {
      flush()
      continue
    }
    current.push(line)
  }
  flush()
  return blocks
}

export function ArticleBody({ text }: { text: string }) {
  const blocks = blocksFrom(text)
  return (
    <div className="space-y-5 text-[17px] leading-8 text-charcoal">
      {blocks.map((block, index) => {
        if (block.startsWith('### ')) {
          return <h3 key={index} className="pt-2 text-xl font-bold text-ink">{block.slice(4)}</h3>
        }
        if (block.startsWith('## ')) {
          return <h2 key={index} className="pt-3 text-2xl font-extrabold text-ink">{block.slice(3)}</h2>
        }
        const lines = block.split('\n')
        if (lines.every((line) => line.startsWith('- '))) {
          return (
            <ul key={index} className="space-y-2 pe-5">
              {lines.map((line) => (
                <li key={line} className="relative before:absolute before:top-3 before:-right-4 before:size-1.5 before:rounded-full before:bg-gold">
                  {line.slice(2)}
                </li>
              ))}
            </ul>
          )
        }
        return <p key={index}>{block}</p>
      })}
    </div>
  )
}
