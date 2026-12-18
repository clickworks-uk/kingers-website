/** The Kingers wordmark — crown lockup, white on dark. */
export default function Logo({ className = 'h-9' }) {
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
