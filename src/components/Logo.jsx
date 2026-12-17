/** The Kingers W126 Club lockup — crown mark plus wordmark, white on dark. */
export default function Logo({ className = 'h-8 sm:h-9' }) {
  return (
    <img
      src="/kingers-logo.png"
      alt="Kingers W126 Club"
      width={1400}
      height={225}
      className={`w-auto ${className}`}
    />
  )
}
