import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

function localize(value, locale) {
  if (value && typeof value === 'object') {
    return value[locale] || value.es || ''
  }
  return value || ''
}

export function ProjectCard({ project, locale = 'es', className }) {
  const title = localize(project.title, locale)
  const description = localize(project.description, locale)
  const category = localize(project.category, locale)
  const technologies = (project.technologies || []).slice(0, 3)

  return (
    <Link
      href={`/works/${project.id}`}
      className={cn(
        'group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm',
        className
      )}
    >
      <div className="overflow-hidden rounded-sm border border-border bg-card transition-colors group-hover:border-brand-border">
        <Image
          src={project.thumbnail}
          alt={title}
          width={640}
          height={400}
          quality={85}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>

      <div className="mt-3 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
          <span className="text-brand">{category}</span>
          {project.year && (
            <span className="tabular-nums">{project.year}</span>
          )}
        </div>

        <h3 className="mt-1.5 flex items-center justify-between gap-2 text-base font-medium tracking-tight text-foreground transition-colors group-hover:text-brand">
          <span className="truncate">{project.shortTitle || title}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
        </h3>

        <p className="mt-1 line-clamp-2 flex-1 text-sm leading-relaxed text-foreground/75">
          {description}
        </p>

        {technologies.length > 0 && (
          <p className="mt-2.5 font-mono text-[11px] text-muted-foreground">
            {technologies.join(' · ')}
          </p>
        )}
      </div>
    </Link>
  )
}
