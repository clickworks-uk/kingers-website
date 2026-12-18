import { ArrowRight } from 'lucide-react'
import Figure from './Figure'
import { events, images, business } from '../data/content'

export default function Events() {
  return (
    <section id="events" className="relative overflow-hidden border-y border-steel/60 bg-navy">
      <Figure
        src={images.events}
        alt=""
        fill
        zoom={false}
        tone="flat"
        overlay="bg-navy/90"
      />

      <div className="relative mx-auto grid max-w-[1600px] items-center gap-10 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-12">
        <div className="reveal lg:col-span-4">
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-azure-bright">
            Upcoming Events
          </p>
          <h2 className="display mt-5 text-[clamp(1.6rem,3.4vw,2.5rem)] text-white">
            Club Meets & Events
          </h2>
          <p className="mt-6 max-w-sm text-pretty text-sm leading-relaxed text-silver sm:text-base">
            Meets, shows and club gatherings across the West Midlands. Dates go
            out on Instagram first.
          </p>
          <a
            href={business.clubInstagramHref}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-solid mt-8"
          >
            Follow for Dates
            <ArrowRight className="size-3.5" strokeWidth={2} />
          </a>
        </div>

        <ul className="reveal flex flex-col gap-3 lg:col-span-8">
          {events.map((event) => (
            <li
              key={event.title}
              className="card flex items-center gap-5 p-5 sm:gap-7 sm:p-6"
            >
              {/* No invented dates — these read TBC until the club confirms */}
              <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-lg border border-steel bg-ink/70 text-center">
                <span className="font-display text-sm font-black text-azure-bright">
                  {event.date ? event.date.day : 'TBC'}
                </span>
                <span className="mt-0.5 font-sans text-[9px] uppercase tracking-[0.18em] text-silver">
                  {event.date ? event.date.month : 'Date'}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-sans text-sm font-medium text-white">
                  {event.title}
                </h3>
                <p className="mt-1 text-sm text-silver">{event.place}</p>
              </div>

              <a
                href={business.clubInstagramHref}
                target="_blank"
                rel="noreferrer noopener"
                className="hidden shrink-0 items-center gap-2 font-sans text-[12px] text-azure-bright transition-colors duration-300 hover:text-white sm:flex"
              >
                Details
                <ArrowRight className="size-3.5" strokeWidth={2} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
