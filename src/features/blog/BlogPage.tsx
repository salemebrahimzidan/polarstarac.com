import { Link } from 'react-router-dom'
import { SmartImage } from '../../components/SmartImage.tsx'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { pages, postHref } from '../../content/paths.ts'
import { photos } from '../../content/media.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

export default function BlogPage() {
  const copy = useCopy()
  const { posts } = useLocalized()
  const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.blog.title, path: pages.blog }]
  return (
    <>
      <Seo title={copy.blog.seoTitle} description={copy.blog.seoDescription} path={pages.blog} crumbs={crumbs} />
      <PageHero title={copy.blog.title} text={copy.blog.lead} image={photos.engineering} crumbs={crumbs} />
      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-16 md:grid-cols-2">
        {posts.map((post) => (
          <Link key={post.slug} to={postHref(post.slug)} className="overflow-hidden rounded-3xl bg-white ring-1 ring-black/5 transition hover:-translate-y-1">
            <div className="relative h-48 bg-ink">
              <SmartImage image={post.image} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="p-5">
              <time dateTime={post.date} className="text-xs text-muted">{post.date}</time>
              <h2 className="mt-2 text-xl font-extrabold leading-8">{post.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted">{post.description}</p>
            </div>
          </Link>
        ))}
      </section>
    </>
  )
}
