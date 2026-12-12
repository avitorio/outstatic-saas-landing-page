import { site } from '@/config/site'

/** Logo mark + product name. The mark matches public/favicon.svg. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold tracking-tight ${className}`}>
      <svg viewBox="0 0 32 32" className="size-7 shrink-0" aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="8" className="fill-brand" />
        <path
          d="M7 17h4l2.5-6 4 11 2.5-5H25"
          fill="none"
          className="stroke-brand-fg"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>{site.name}</span>
    </span>
  )
}
