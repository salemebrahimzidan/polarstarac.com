import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro.tsx'
import { Seo } from '../components/Seo.tsx'
import { pages, postHref } from '../content/paths.ts'
import { posts } from '../content/posts.ts'
import { SmartImage } from '../components/SmartImage.tsx'

export default function BlogPage() {
  return (
    <>
      <Seo
        title="المدونة - شركة بولار ستار للتكييف والمقاولات"
        description="مقالات عن التكييف المركزي وVRF والدكت والصيانة في جدة ومكة."
        path={pages.blog}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'المدونة', path: pages.blog }]}
      />
      <PageIntro title="المدونة" text="مقالات من بيانات الموقع عن التكييف المركزي وأنظمة VRF والصيانة." />
      <section className="shell grid gap-4 py-14 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.slug} to={postHref(post.slug)} className="panel overflow-hidden">
            <SmartImage image={post.image} alt="" className="h-44 w-full object-cover" />
            <div className="p-5">
              <time className="text-xs text-muted" dateTime={post.date}>{post.date}</time>
              <h2 className="mt-2 text-lg font-extrabold leading-7">{post.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted">{post.description}</p>
            </div>
          </Link>
        ))}
      </section>
    </>
  )
}
