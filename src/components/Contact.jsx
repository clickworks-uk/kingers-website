import { useState } from 'react'
import { ArrowRight, Check, MapPin, Phone, Mail } from 'lucide-react'
import Figure from './Figure'
import { images } from '../data/content'

const fields = [
  { name: 'name', label: 'Full Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'chassis', label: 'Chassis / Model', type: 'text', placeholder: '560 SEC, 500 SEL…' },
]

const details = [
  { icon: MapPin, label: 'Workshop', value: 'Unit 7, Chassis Works — By Appointment' },
  { icon: Phone, label: 'Telephone', value: '+44 (0)20 7946 0126' },
  { icon: Mail, label: 'Email', value: 'commissions@kingersw126.club' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="group relative border-t border-white/10 bg-ink">
      <div className="mx-auto grid max-w-[1800px] lg:grid-cols-2">
        {/* Visual */}
        <Figure
          src={images.commission}
          alt="Mercedes-Benz W126 detail in the workshop"
          tone="flat"
          className="aspect-16/11 w-full lg:aspect-auto lg:min-h-[44rem]"
          overlay="bg-gradient-to-t from-ink via-ink/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink/70"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />

        {/* Form */}
        <div className="reveal flex flex-col justify-center px-6 py-16 sm:px-10 sm:py-20 lg:px-16 xl:px-24">
          <p className="eyebrow">Commissions</p>
          <h2 className="display mt-5 text-[clamp(1.6rem,4.2vw,2.75rem)] text-balance">
            Start a Commission
          </h2>
          <p className="mt-6 max-w-md text-pretty text-sm font-light leading-relaxed text-silver sm:text-base">
            Tell us the chassis and the intent. We respond to every enquiry
            within two working days with an outline of scope, lead time and
            investment.
          </p>

          {sent ? (
            <div className="mt-10 flex max-w-md items-center gap-4 border border-crimson/60 bg-crimson/5 px-6 py-6">
              <Check className="size-5 shrink-0 text-crimson" strokeWidth={2} />
              <p className="text-sm font-light leading-relaxed text-white">
                Enquiry received. A member of the workshop will be in touch
                shortly.
              </p>
            </div>
          ) : (
            <form
              className="mt-10 max-w-md"
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
            >
              <div className="flex flex-col gap-5">
                {fields.map((field) => (
                  <label key={field.name} className="block">
                    <span className="label block text-silver">{field.label}</span>
                    <input
                      required
                      type={field.type}
                      name={field.name}
                      autoComplete={field.autoComplete}
                      placeholder={field.placeholder}
                      className="mt-3 w-full border border-white/15 bg-carbon px-4 py-3.5 text-sm font-light text-white placeholder:text-white/25 transition-colors duration-300 focus:border-crimson focus:outline-none"
                    />
                  </label>
                ))}

                <label className="block">
                  <span className="label block text-silver">The Brief</span>
                  <textarea
                    required
                    name="brief"
                    rows={4}
                    placeholder="Widebody conversion, engine specification, interior direction…"
                    className="mt-3 w-full resize-none border border-white/15 bg-carbon px-4 py-3.5 text-sm font-light text-white placeholder:text-white/25 transition-colors duration-300 focus:border-crimson focus:outline-none"
                  />
                </label>
              </div>

              <button type="submit" className="btn-solid mt-8 w-full sm:w-auto">
                Submit Enquiry
                <ArrowRight className="size-3.5" strokeWidth={1.75} />
              </button>
            </form>
          )}

          {/* Workshop details */}
          <dl className="mt-14 grid max-w-md gap-px border-t border-white/10 pt-10">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4 py-3">
                <Icon className="mt-0.5 size-4 shrink-0 text-crimson" strokeWidth={1.5} />
                <div>
                  <dt className="label text-white/40">{label}</dt>
                  <dd className="mt-1.5 text-sm font-light text-silver">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
