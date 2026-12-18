import { ArrowRight, Crown } from 'lucide-react'
import { business } from '../data/content'

export default function JoinBand() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-navy via-[#12305c] to-navy">
      <div className="absolute inset-0 bg-[radial-gradient(70%_120%_at_70%_50%,rgba(47,128,237,0.25)_0%,transparent_70%)]" />

      <div className="relative mx-auto flex max-w-[1600px] flex-col items-start gap-8 px-6 py-14 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="reveal flex items-start gap-6">
          <Crown className="hidden size-10 shrink-0 text-white/80 sm:block" strokeWidth={1.25} />
          <div>
            <h2 className="display text-[clamp(1.3rem,2.6vw,2rem)] text-white">
              Become a Member Today
            </h2>
            <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-silver sm:text-base">
              Be part of the {business.name} — meets, shows, workshop advice and
              a group of people who care about the same car.
            </p>
          </div>
        </div>

        <a href="#contact" className="btn-ghost reveal shrink-0 px-8">
          Join The Club
          <ArrowRight className="size-3.5" strokeWidth={2} />
        </a>
      </div>
    </section>
  )
}
