import { Link, useLocation, useParams } from 'react-router-dom'
import { ArticleBody } from '../components/ArticleBody.tsx'
import { PageIntro } from '../components/PageIntro.tsx'
import { Seo } from '../components/Seo.tsx'
import { pages, postHref } from '../content/paths.ts'
import { getPost } from '../content/posts.ts'
import { company } from '../content/site.ts'

export default function PostPage() {
  const { slug = '' } = useParams()
  const { pathname } = useLocation()
  const post = getPost(slug || pathname)
  if (!post) {
    return (
      <section className="shell py-20">
        <h1 className="text-3xl font-extrabold">المقال غير موجود</h1>
        <Link to={pages.blog} className="mt-4 inline-flex font-bold text-gold">العودة إلى المدونة</Link>
      </section>
    )
  }
  return (
    <>
      <Seo
        title={`${post.title} | ${company.short}`}
        description={post.description}
        path={postHref(post.slug)}
        image={post.image.jpg}
        type="article"
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'المدونة', path: pages.blog }, { name: post.title, path: postHref(post.slug) }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          datePublished: post.date,
          author: { '@type': 'Organization', name: company.name },
          description: post.description,
        }}
      />
      <PageIntro title={post.title} text={post.description} />
      <article className="shell max-w-3xl py-14">
        <time dateTime={post.date} className="text-sm text-muted">{post.date}</time>
        <div className="mt-6">
          <ArticleBody text={post.body} />
        </div>
      </article>
    </>
  )
}
