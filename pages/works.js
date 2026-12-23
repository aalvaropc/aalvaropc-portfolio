import { useMemo, useState } from 'react'
import Layout from '../components/layouts/article'
import Reveal from '../components/reveal'
import ProjectsComingSoon from '../components/projects-coming-soon'
import { ProjectCard } from '../components/project-card'
import { useI18n } from '../lib/i18nContext'
import { isProjectVisible } from '../lib/works-visibility'
import { cn } from '@/lib/utils'

const Works = () => {
  const { getWorks, locale, t, tInterpolate } = useI18n()
  const worksData = getWorks()
  const [selectedCategory, setSelectedCategory] = useState('all')

  const visibleProjects = useMemo(
    () =>
      (worksData?.projects || []).filter(project =>
        isProjectVisible(project.id)
      ),
    [worksData]
  )

  const categories = useMemo(() => {
    const map = new Map()
    visibleProjects.forEach(project => {
      const key = project.categoryKey || project.category
      const label =
        typeof project.category === 'object'
          ? project.category[locale] || project.category.es
          : project.category
      if (key && label && !map.has(key)) {
        map.set(key, label)
      }
    })
    return Array.from(map.entries()).map(([key, label]) => ({ key, label }))
  }, [visibleProjects, locale])

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') return visibleProjects
    return visibleProjects.filter(
      project => (project.categoryKey || project.category) === selectedCategory
    )
  }, [visibleProjects, selectedCategory])

  const countText =
    filteredProjects.length === 1
      ? t('works.countSingular', '1 proyecto')
      : tInterpolate
        ? tInterpolate(
            'works.countLabel',
            { count: filteredProjects.length },
            `${filteredProjects.length} proyectos`
          )
        : `${filteredProjects.length} proyectos`

  return (
    <Layout title={worksData?.title || 'Proyectos'}>
      <div className="mb-8 border-b border-border pb-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">
              {worksData?.title || 'Proyectos'}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
              {t(
                'works.subtitle',
                'Sistemas backend, agentes de IA verificables, gateways y herramientas open source que he construido recientemente.'
              )}
            </p>
          </div>
          {visibleProjects.length > 0 && (
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {countText}
            </span>
          )}
        </div>

        {categories.length > 1 && (
          <div
            role="group"
            aria-label={t('works.allCategories', 'Filtrar por categoría')}
            className="mt-7 flex flex-wrap gap-x-6 gap-y-2"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              className={cn(
                'border-b-2 pb-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                selectedCategory === 'all'
                  ? 'border-brand text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              )}
            >
              {t('works.allCategories', 'Todos')}
            </button>
            {categories.map(category => {
              const active = selectedCategory === category.key
              return (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => setSelectedCategory(category.key)}
                  aria-pressed={active}
                  className={cn(
                    'border-b-2 pb-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
                    active
                      ? 'border-brand text-foreground'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  )}
                >
                  {category.label}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.04} className="flex">
              <ProjectCard
                project={project}
                locale={locale}
                className="w-full"
              />
            </Reveal>
          ))}
        </div>
      ) : (
        <ProjectsComingSoon
          title={worksData?.comingSoon?.title}
          description={worksData?.comingSoon?.description}
        />
      )}
    </Layout>
  )
}

export default Works
