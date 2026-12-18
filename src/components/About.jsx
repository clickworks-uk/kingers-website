import { ArrowRight } from 'lucide-react'
import Figure from './Figure'
import { about, images, business } from '../data/content'

export default function About() {
  return (
    <section id="about" className="group relative overflow-hidden bg-ink">
      <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-12">
        {/* Detail shot */}
        <Figure
          src={images.aboutDetail}
          alt="Mercedes-Benz W126 front detail"
          className="aspect-4/3 w-full rounded-xl lg:col-span-4 lg:aspect-3/4"
          overlay="bg-gradient-to-t from-ink/80 via-transparent to-transparent"
          sizes="(min-width: 1024px) 30vw, 100vw"
        />

        {/* Copy */}
        <div className="reveal lg:col-span-4">
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-azure-bright">
            {about.eyebrow}
          </p>
          <h2 className="display mt-5 text-[clamp(1.6rem,3.4vw,2.5rem)] text-white">
            {about.title}
          </h2>
          {about.body.map((para) => (
            <p key={para} className="mt-5 text-pretty text-sm leading-relaxed text-silver sm:text-base">
              {para}
            </p>
          ))}
          <a href="#services" className="btn-solid mt-8">
            Learn More About Us
            <ArrowRight className="size-3.5" strokeWidth={2} />
          </a>
        </div>

        {/* Star shot + quote */}
        <div className="reveal lg:col-span-4">
          <Figure
            src={images.aboutStar}
            alt="Mercedes-Benz bonnet star"
            className="aspect-4/3 w-full rounded-xl"
            overlay="bg-gradient-to-t from-ink/70 via-transparent to-transparent"
            sizes="(min-width: 1024px) 30vw, 100vw"
          />
          <figure className="mt-8 text-center lg:text-right">
            <blockquote className="font-sans text-lg italic leading-relaxed text-azure-bright sm:text-xl">
              “{about.quote}”
            </blockquote>
            <figcaption className="mt-4 font-sans text-[11px] uppercase tracking-[0.24em] text-silver">
              {business.name}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
