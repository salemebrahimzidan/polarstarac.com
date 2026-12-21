import { Link, useLocation, useParams } from 'react-router-dom'
import { ArticleBody } from '../../components/ArticleBody.tsx'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { pages, postHref } from '../../content/paths.ts'
import { getPost } from '../../content/posts.ts'
import { SITE_URL } from '../../content/site.ts'
import { useCopy, useLocalized } from '../../i18n/context.tsx'

export default function PostPage() {
  const { slug = '' } = useParams()
  const { pathname } = useLocation()
  const copy = useCopy()
  const { company, posts } = useLocalized()
  const found = getPost(slug || pathname)
  const post = found ? posts.find((item) => item.slug === found.slug) : undefined
  if (!post) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20">
        <h1 className="text-3xl font-extrabold">{copy.actions.postMissing}</h1>
        <Link to={pages.blog} className="mt-4 inline-flex font-bold text-gold-deep">{copy.actions.backBlog}</Link>
      </section>
    )
  }
  const crumbs = [
    { name: copy.nav.home, path: '/' },
    { name: copy.nav.blog, path: pages.blog },
    { name: post.title, path: postHref(post.slug) },
  ]

  return (
    <>
      <Seo
        title={`${post.title} | ${company.short}`}
        description={post.description}
        path={postHref(post.slug)}
        image={post.image.jpg}
        imageAlt={post.title}
        type="article"
        crumbs={crumbs}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          datePublished: post.date,
          dateModified: post.date,
          inLanguage: 'ar-SA',
          image: `${SITE_URL}${post.image.jpg}`,
          author: { '@type': 'Organization', name: company.name, url: SITE_URL },
          publisher: { '@type': 'Organization', name: company.name, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` } },
          mainEntityOfPage: `${SITE_URL}${postHref(post.slug)}`,
          description: post.description,
        }}
      />
      <PageHero title={post.title} text={post.description} image={post.image} crumbs={[{ name: copy.nav.home, path: '/' }, { name: copy.nav.blog, path: pages.blog }, { name: copy.actions.article, path: postHref(post.slug) }]} />
      <article className="bg-paper py-12">
        <div className="shell max-w-3xl">
        <time dateTime={post.date} className="text-sm text-muted">{post.date}</time>
        <div className="mt-6 rounded-[1.2rem] bg-white p-6 ring-1 ring-black/5 md:p-8">
          <ArticleBody text={post.body} />
        </div>
        <h2 className="mt-10 text-xl font-extrabold">{copy.actions.otherArticles}</h2>
        <ul className="mt-4 space-y-2">
          {posts.filter((item) => item.slug !== post.slug).slice(0, 4).map((item) => (
            <li key={item.slug}><Link to={postHref(item.slug)} className="font-semibold hover:text-gold-deep">{item.title}</Link></li>
          ))}
        </ul>
        </div>
      </article>
    </>
  )
}
