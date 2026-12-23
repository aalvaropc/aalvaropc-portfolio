import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Play } from 'lucide-react'
import { AspectRatio } from '../../components/content'
import Layout from '../../components/layouts/article'
import { PostImage } from '../../components/post'
import { useI18n } from '../../lib/i18nContext'
import { posts, getPostBySlug } from '../../data/posts'

export async function getStaticPaths() {
  return {
    paths: posts.map(post => ({ params: { slug: post.id } })),
    fallback: false
  }
}

export async function getStaticProps({ params }) {
  const post = getPostBySlug(params.slug)
  if (!post) {
    return { notFound: true }
  }
  return {
    props: {
      slug: params.slug
    }
  }
}

export default function PostDetailPage({ slug }) {
  const { locale, t, pick } = useI18n()
  const post = getPostBySlug(slug)

  if (!post) {
    return (
      <Layout title="Not Found">
        <p className="text-muted-foreground">Publicación no encontrada.</p>
      </Layout>
    )
  }

  const title = pick(post.title)
  const description = pick(post.fullDescription)
  const category = pick(post.category)
  const sectionTitle = pick(post.sectionTitle)
  const items = post.items?.[locale] || post.items?.es || []
  const tags = post.tags?.[locale] || post.tags?.es || []

  return (
    <Layout title={title}>
      <article className="space-y-10">
        <header className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/posts"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t('nav.posts', 'Publicaciones')}
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center rounded border border-brand-border bg-brand-soft px-2 py-0.5 font-mono text-[11px] font-medium text-brand">
                {category}
              </span>
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {post.year} · {post.readTime}
              </span>
            </div>
          </div>

          <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            {title}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {post.meta.presentation && (
              <a
                href={post.meta.presentation}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                {t('post.presentation', 'Presentación')}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {post.meta.event && (
              <a
                href={post.meta.event}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-brand-border hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {t('post.event', 'Evento')}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {post.meta.slides && (
              <a
                href={post.meta.slides}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-brand-border hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {t('post.slides', 'Diapositivas')}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags.map(tag => (
                <span
                  key={tag}
                  className="rounded border border-border bg-card px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {post.video?.url && (
          <section>
            <h2 className="mb-4 text-xl font-semibold tracking-tight">
              {t('post.video', 'Grabación')}
            </h2>
            <AspectRatio ratio={16 / 9}>
              <iframe
                src={post.video.url}
                title={pick(post.video.title)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </AspectRatio>
          </section>
        )}

        {items.length > 0 && (
          <section>
            <h2 className="mb-5 text-xl font-semibold tracking-tight">
              {sectionTitle}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-border bg-card p-5"
                >
                  <h3 className="text-sm font-semibold text-foreground">
                    {item.topic}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {post.images?.length > 0 && (
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {post.images.map(image => (
              <PostImage
                key={image.src}
                src={image.src}
                alt={image.alt}
                caption={pick(image.caption)}
              />
            ))}
          </section>
        )}
      </article>
    </Layout>
  )
}
