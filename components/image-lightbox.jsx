import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function ImageLightbox({
  images = [],
  activeIndex,
  onClose,
  onNavigate,
  labels = {}
}) {
  const isOpen =
    typeof activeIndex === 'number' &&
    activeIndex >= 0 &&
    activeIndex < images.length

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowRight' && images.length > 1) {
        onNavigate((activeIndex + 1) % images.length)
      } else if (event.key === 'ArrowLeft' && images.length > 1) {
        onNavigate((activeIndex - 1 + images.length) % images.length)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, activeIndex, images.length, onClose, onNavigate])

  if (!isOpen) return null

  const current = images[activeIndex]
  const hasMultiple = images.length > 1

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.caption || current.alt}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col items-center gap-4"
        onClick={event => event.stopPropagation()}
      >
        <div className="flex w-full items-center justify-between gap-4">
          <span className="font-mono text-xs tabular-nums text-white/75">
            {activeIndex + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={labels.close || 'Cerrar vista ampliada'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 bg-black/50 text-white transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative flex w-full items-center justify-center">
          {hasMultiple && (
            <button
              type="button"
              onClick={() =>
                onNavigate((activeIndex - 1 + images.length) % images.length)
              }
              aria-label={labels.prev || 'Imagen anterior'}
              className="absolute left-2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-black/60 text-white transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:-left-14"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[75vh] w-auto max-w-full rounded-md border border-white/15 object-contain"
          />

          {hasMultiple && (
            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % images.length)}
              aria-label={labels.next || 'Siguiente imagen'}
              className="absolute right-2 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 bg-black/60 text-white transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:-right-14"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>

        {current.caption && (
          <p className="max-w-3xl text-center text-sm text-white/85">
            {current.caption}
          </p>
        )}
      </div>
    </div>
  )
}
