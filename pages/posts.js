import Layout from '../components/layouts/article'
import Reveal from '../components/reveal'
import { PostGridItem } from '../components/grid-items'
import { useI18n } from '../lib/i18nContext'

const fallbackThumbnails = {
  GrupoEstadistica: '/images/posts/estadistica/portada-diapo.png',
  ArqBasadaEventos: '/images/posts/wlp/EdaWlp.png'
}

const Posts = () => {
  const { getPosts, locale, t } = useI18n()
  const postsData = getPosts()
  const articles = postsData?.articles || []

  return (
    <Layout title={postsData?.title || 'Publicaciones'}>
      <div className="mb-8 border-b border-border pb-5">
        <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">
          {postsData?.title || 'Publicaciones'}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          {t(
            'posts.subtitle',
            'Charlas técnicas, grupos de estudio y notas de ingeniería.'
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {articles.map((article, index) => (
          <Reveal key={article.id} delay={index * 0.06} className="flex">
            <PostGridItem
              id={article.id}
              title={article.title}
              thumbnail={article.thumbnail || fallbackThumbnails[article.id]}
              date={article.date}
              readTime={article.readTime}
              tags={article.tags}
              locale={locale}
            >
              {article.description}
            </PostGridItem>
          </Reveal>
        ))}
      </div>
    </Layout>
  )
}

export default Posts
