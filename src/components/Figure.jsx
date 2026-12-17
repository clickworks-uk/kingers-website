import { useState } from 'react'

/**
 * Full-bleed image with a slow scale-up on hover of its parent `.group`.
 * Falls back to a charcoal gradient if a remote placeholder fails to load,
 * so the layout never collapses to an empty frame.
 *
 * Pass `fill` when the figure should cover a positioned parent instead of
 * occupying flow — it owns the positioning class either way, so callers never
 * fight it with a second one.
 *
 * `tone` grades the shot so a mixed set of photography still reads as one
 * body of work — 'heavy' is for anything that arrives too warm or too bright.
 */
const tones = {
  default: 'grayscale-[20%] group-hover:grayscale-0',
  heavy: 'grayscale-[65%] brightness-[0.8] group-hover:grayscale-[35%]',
  flat: 'grayscale-[45%]',
}

export default function Figure({
  src,
  alt,
  className = '',
  imgClassName = '',
  sizes,
  loading = 'lazy',
  priority = false,
  overlay = 'bg-gradient-to-t from-ink via-ink/25 to-transparent',
  zoom = true,
  tone = 'default',
  fill = false,
}) {
  const [failed, setFailed] = useState(false)

  return (
    <div
      className={`${
        fill ? 'absolute inset-0' : 'relative'
      } overflow-hidden bg-carbon ${className}`}
    >
      {failed ? (
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#262626_0%,#141414_45%,#0a0a0a_100%)]" />
      ) : (
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? 'eager' : loading}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setFailed(true)}
          className={`absolute inset-0 size-full object-cover transition-all duration-[1400ms] ease-out ${
            tones[tone] ?? tones.default
          } ${zoom ? 'group-hover:scale-[1.08]' : ''} ${imgClassName}`}
        />
      )}
      {overlay ? <div className={`absolute inset-0 ${overlay}`} /> : null}
    </div>
  )
}
