import { useState } from 'react'
import { ArrowRight, Check, MapPin, Phone, Mail } from 'lucide-react'
import { InstagramMark } from './SocialIcons'
import Figure from './Figure'
import { images, business } from '../data/content'

const fields = [
  { name: 'name', label: 'Your Name', type: 'text', autoComplete: 'name' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  { name: 'car', label: 'Model & Year', type: 'text', placeholder: '500 SEC, 1989…' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="group relative border-t border-steel/60 bg-navy">
      <div className="mx-auto grid max-w-[1800px] lg:grid-cols-2">
        <Figure
          src={images.contact}
          alt="Mercedes-Benz W126 interior"
          tone="heavy"
          className="aspect-16/11 w-full lg:aspect-auto lg:min-h-[42rem]"
          overlay="bg-gradient-to-t from-navy via-navy/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-navy/80"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />

        <div className="reveal flex flex-col justify-center px-6 py-16 sm:px-10 sm:py-20 lg:px-16 xl:px-24">
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-azure-bright">Contact</p>
          <h2 className="display mt-5 text-[clamp(1.6rem,3.4vw,2.5rem)] text-white">
            Tell Us the Car
          </h2>
          <p className="mt-6 max-w-md text-pretty text-sm leading-relaxed text-silver sm:text-base">
            Quickest way to reach us is the phone. For a part, have the model,
            year and the part you need to hand.
          </p>

          {/* Phone first — it is how this business actually runs */}
          <a
            href={business.phoneHref}
            className="card mt-8 flex max-w-md items-center justify-between gap-4 px-6 py-5 hover:border-azure"
          >
            <span className="flex items-center gap-4">
              <Phone className="size-5 shrink-0 text-azure-bright" strokeWidth={1.5} />
              <span>
                <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-white/40">Call the Workshop</span>
                <span className="display mt-1.5 block text-base text-white sm:text-lg">
                  {business.phoneDisplay}
                </span>
              </span>
            </span>
            <ArrowRight className="size-4 text-silver" strokeWidth={1.75} />
          </a>

          {sent ? (
            <div className="mt-6 flex max-w-md items-center gap-4 rounded-xl border border-azure/60 bg-azure/10 px-6 py-6">
              <Check className="size-5 shrink-0 text-azure-bright" strokeWidth={2} />
              <p className="text-sm leading-relaxed text-white">
                Thanks — we will come back to you. For anything urgent, call the
                number above.
              </p>
            </div>
          ) : (
            <form
              className="mt-6 max-w-md"
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
            >
              <div className="flex flex-col gap-5">
                {fields.map((field) => (
                  <label key={field.name} className="block">
                    <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-silver">{field.label}</span>
                    <input
                      required
                      type={field.type}
                      name={field.name}
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      className="mt-3 w-full rounded-lg border border-steel bg-ink/70 px-4 py-3.5 text-sm text-white placeholder:text-white/25 transition-colors duration-300 focus:border-azure focus:outline-none"
                    />
                  </label>
                ))}

                <label className="block">
                  <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-silver">
                    Job or Part Needed
                  </span>
                  <textarea
                    required
                    name="details"
                    rows={4}
                    placeholder="Sunroof not closing — or — nearside front wing, 560 SEC…"
                    className="mt-3 w-full resize-none rounded-lg border border-steel bg-ink/70 px-4 py-3.5 text-sm text-white placeholder:text-white/25 transition-colors duration-300 focus:border-azure focus:outline-none"
                  />
                </label>
              </div>

              <button type="submit" className="btn-solid mt-8 w-full sm:w-auto">
                Send Enquiry
                <ArrowRight className="size-3.5" strokeWidth={1.75} />
              </button>
            </form>
          )}

          <dl className="mt-14 grid max-w-md gap-px border-t border-steel/60 pt-10">
            <div className="flex items-start gap-4 py-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-azure-bright" strokeWidth={1.5} />
              <div>
                <dt className="font-sans text-[11px] uppercase tracking-[0.18em] text-white/40">Workshop</dt>
                <dd className="mt-1.5 text-sm text-silver">
                  {business.region} — collection and viewing by arrangement
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-4 py-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-azure-bright" strokeWidth={1.5} />
              <div>
                <dt className="font-sans text-[11px] uppercase tracking-[0.18em] text-white/40">Email</dt>
                <dd className="mt-1.5 text-sm text-silver">
                  <a
                    href={`mailto:${business.email}`}
                    className="transition-colors duration-300 hover:text-white"
                  >
                    {business.email}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-4 py-3">
              <InstagramMark className="mt-0.5 size-4 shrink-0 text-azure-bright" />
              <div>
                <dt className="font-sans text-[11px] uppercase tracking-[0.18em] text-white/40">Instagram</dt>
                <dd className="mt-1.5 text-sm text-silver">
                  <a
                    href={business.instagramHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="transition-colors duration-300 hover:text-white"
                  >
                    {business.instagram}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
