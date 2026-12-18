export function PageIntro({ title, text }: { title: string; text?: string }) {
  return (
    <header className="bg-ink text-white">
      <div className="shell py-12 md:py-16">
        <h1 className="max-w-4xl text-3xl font-extrabold leading-snug md:text-4xl">{title}</h1>
        {text ? <p className="mt-4 max-w-3xl text-lg leading-8 text-white/80">{text}</p> : null}
      </div>
    </header>
  )
}
