import { Link } from 'react-router-dom'
import { SmartImage } from '../../components/SmartImage.tsx'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { pages, postHref } from '../../content/paths.ts'
import { photos } from '../../content/media.ts'
import { SITE_URL } from '../../content/site.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

export default function BlogPage() {
  const copy = useCopy()
  const { posts } = useLocalized()
  const crumbs = [{ name: copy.nav.home, path: '/' }, { name: copy.blog.title, path: pages.blog }]

  return (
    <>
      <Seo
        title={copy.blog.seoTitle}
        description={copy.blog.seoDescription}
        path={pages.blog}
        image={photos.interior.jpg}
        imageAlt={copy.blog.title}
        crumbs={crumbs}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: copy.blog.seoTitle,
          url: `${SITE_URL}${pages.blog}`,
          inLanguage: 'ar-SA',
          blogPost: posts.map((post) => ({
            '@type': 'BlogPosting',
            headline: post.title,
            url: `${SITE_URL}${postHref(post.slug)}`,
            datePublished: post.date,
            description: post.description,
          })),
        }}
      />
      <PageHero title={copy.blog.title} text={copy.blog.lead} image={photos.interior} crumbs={crumbs} />
      <section className="bg-paper py-16 md:py-20">
        <div className="shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.slug} to={postHref(post.slug)} className="group overflow-hidden rounded-[1.2rem] bg-white ring-1 ring-black/5">
            <div className="relative h-48 overflow-hidden bg-ink">
              <SmartImage image={post.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <time dateTime={post.date} className="text-xs text-muted">{post.date}</time>
              <h2 className="mt-2 text-xl font-extrabold leading-8 text-ink">{post.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted">{post.description}</p>
            </div>
          </Link>
        ))}
        </div>
      </section>
    </>
  )
}
