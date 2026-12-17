export default function SectionHeading({ eyebrow, title, lede, align = 'left' }) {
  return (
    <div
      className={`reveal flex flex-col ${
        align === 'center' ? 'items-center text-center' : 'items-start'
      }`}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="display mt-5 max-w-3xl text-[clamp(1.6rem,4.6vw,3.25rem)] text-balance">
        {title}
      </h2>
      <div className="mt-6 h-px w-16 bg-crimson" />
      {lede ? (
        <p className="mt-6 max-w-xl text-pretty text-sm font-light leading-relaxed text-silver sm:text-base">
          {lede}
        </p>
      ) : null}
    </div>
  )
}
