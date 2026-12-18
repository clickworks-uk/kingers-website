import { useRef } from 'react'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import Figure from './Figure'
import { images } from '../data/content'

export default function Gallery() {
  const track = useRef(null)

  const scrollBy = (dir) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: dir * (el.clientWidth * 0.6), behavior: 'smooth' })
  }

  return (
    <section id="gallery" className="bg-ink">
      <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-12">
        <div className="reveal lg:col-span-3">
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-azure-bright">
            Our Gallery
          </p>
          <h2 className="display mt-5 text-[clamp(1.6rem,3.4vw,2.5rem)] text-white">
            W126 in Focus
          </h2>
          <p className="mt-6 max-w-xs text-pretty text-sm leading-relaxed text-silver">
            Cars through the workshop, members&apos; own and the days out
            between.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Previous images"
              className="flex size-10 items-center justify-center rounded-full border border-steel text-silver transition-colors duration-300 hover:border-azure hover:text-white"
            >
              <ChevronLeft className="size-4" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Next images"
              className="flex size-10 items-center justify-center rounded-full border border-steel text-silver transition-colors duration-300 hover:border-azure hover:text-white"
            >
              <ChevronRight className="size-4" strokeWidth={2} />
            </button>
            <a href="#contact" className="btn-outline ml-2 px-5 py-2.5">
              Share Yours
              <ArrowRight className="size-3.5" strokeWidth={2} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-9">
          <ul
            ref={track}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {images.gallery.map((src, i) => (
              <li
                key={src}
                className="group w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
              >
                <Figure
                  src={src}
                  alt={`Mercedes-Benz W126 — gallery image ${i + 1}`}
                  className="aspect-4/3 w-full rounded-xl"
                  overlay="bg-gradient-to-t from-ink/60 via-transparent to-transparent"
                  sizes="(min-width: 1024px) 30vw, 78vw"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
