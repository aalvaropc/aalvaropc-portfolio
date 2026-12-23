import NextLink from 'next/link'
import Image from 'next/image'

const CardImage = ({ thumbnail, alt }) => (
  <div className="overflow-hidden rounded-sm border border-border bg-card transition-colors group-hover:border-brand-border">
    <Image
      src={thumbnail}
      alt={alt}
      width={640}
      height={400}
      quality={85}
      loading="lazy"
      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
    />
  </div>
)

export const GridItem = ({ children, href, title, thumbnail }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
  >
    <CardImage thumbnail={thumbnail} alt={title} />
    <h3 className="mt-3 font-medium transition-colors group-hover:text-brand">
      {title}
    </h3>
    <p className="mt-1 text-sm text-muted-foreground">{children}</p>
  </a>
)

export const WorkGridItem = ({ children, id, title, thumbnail }) => (
  <NextLink
    href={`/works/${id}`}
    className="group block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
  >
    <CardImage thumbnail={thumbnail} alt={`Proyecto: ${title}`} />
    <h3 className="mt-3 text-lg font-medium tracking-tight transition-colors group-hover:text-brand">
      {title}
    </h3>
    <p className="mt-1 text-sm text-muted-foreground">{children}</p>
  </NextLink>
)

export const PostGridItem = ({
  children,
  id,
  title,
  thumbnail,
  date,
  readTime,
  tags,
  locale
}) => (
  <NextLink
    href={`/posts/${id}`}
    className="group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
  >
    <CardImage thumbnail={thumbnail} alt={`Publicación: ${title}`} />
    <div className="mt-4 flex flex-1 flex-col">
      {(date || readTime) && (
        <p className="font-mono text-xs tabular-nums text-muted-foreground">
          {date && (
            <time dateTime={date}>
              {new Date(`${date}T00:00:00`).toLocaleDateString(
                locale === 'en' ? 'en-US' : 'es-ES',
                { year: 'numeric', month: 'short' }
              )}
            </time>
          )}
          {date && readTime && <span aria-hidden="true"> · </span>}
          {readTime}
        </p>
      )}
      <h3 className="mt-2 text-lg font-medium tracking-tight text-foreground transition-colors group-hover:text-brand">
        {title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/75">
        {children}
      </p>
      {Array.isArray(tags) && tags.length > 0 && (
        <p className="mt-4 border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
          {tags.slice(0, 4).join(' · ')}
        </p>
      )}
    </div>
  </NextLink>
)
