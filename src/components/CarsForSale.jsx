import { Phone, ArrowUpRight } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { business } from '../data/content'

export default function CarsForSale() {
  return (
    <section id="cars" className="border-t border-white/10 bg-carbon">
      <div className="mx-auto max-w-[1800px] px-6 py-20 sm:px-10 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Cars for Sale"
              title="Complete Cars, Now and Then"
              lede="Whole cars come up through the workshop — a 500 SEL most recently. Stock changes constantly and never lasts long, so ask what is in."
            />
          </div>

          <div className="reveal flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <a href={business.phoneHref} className="btn-solid">
              <Phone className="size-3.5" strokeWidth={2} />
              {business.phoneDisplay}
            </a>
            <a
              href={business.instagramHref}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-outline"
            >
              See Instagram
              <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
