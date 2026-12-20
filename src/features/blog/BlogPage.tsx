import { Link } from 'react-router-dom'
import { SmartImage } from '../../components/SmartImage.tsx'
import { PageHero } from '../../components/PageHero.tsx'
import { Seo } from '../../components/Seo.tsx'
import { pages, postHref } from '../../content/paths.ts'
import { posts } from '../../content/posts.ts'
import { photos } from '../../content/media.ts'

export default function BlogPage() {
  return (
    <>
      <Seo
        title="المدونة - شركة بولار ستار للتكييف والمقاولات"
        description="مقالات بولار ستار عن التكييف المركزي وVRF وVRV والدكت وصيانة المكيفات في جدة ومكة."
        path={pages.blog}
        crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'المدونة', path: pages.blog }]}
      />
      <PageHero title="المدونة" text="أرشيف المقالات المنشورة عن أنظمة التكييف والمشاريع في جدة ومكة." image={photos.engineering} crumbs={[{ name: 'الرئيسية', path: '/' }, { name: 'المدونة', path: pages.blog }]} />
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
