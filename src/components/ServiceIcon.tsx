import { memo } from 'react'

interface IconProps {
  name: string
  className?: string
  strokeWidth?: number
}

/**
 * Custom hand-drawn SVG icons for each Elay service.
 * Stroke-based, consistent weight, designed for the orbital ecosystem.
 */
function ServiceIconBase({ name, className = '', strokeWidth = 1.6 }: IconProps) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {name === 'web' && (
        <g {...common}>
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M3 8h18" />
          <circle cx="5.5" cy="6" r="0.5" fill="currentColor" stroke="none" />
          <circle cx="7.5" cy="6" r="0.5" fill="currentColor" stroke="none" />
          <path d="M9 21h6M12 18v3" />
        </g>
      )}
      {name === 'code' && (
        <g {...common}>
          <path d="M8 7l-5 5 5 5" />
          <path d="M16 7l5 5-5 5" />
          <path d="M13 5l-2 14" />
        </g>
      )}
      {name === 'brand' && (
        <g {...common}>
          <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 16.5 7.1 18.2 8 12.7 4 8.8 9.5 8z" />
        </g>
      )}
      {name === 'ux' && (
        <g {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M3 9h18" />
          <path d="M9 21V9" />
          <circle cx="6" cy="6" r="0.6" fill="currentColor" stroke="none" />
        </g>
      )}
      {name === 'motion' && (
        <g {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
        </g>
      )}
      {name === 'seo' && (
        <g {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
          <path d="M8 11h6M11 8v6" opacity="0.6" />
        </g>
      )}
      {name === 'content' && (
        <g {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="8.5" cy="10" r="1.6" />
          <path d="M3 16l4.5-4 3 2.5L15 11l6 5" />
        </g>
      )}
      {name === 'auto' && (
        <g {...common}>
          <circle cx="6.5" cy="6.5" r="2.5" />
          <circle cx="17.5" cy="17.5" r="2.5" />
          <path d="M9 6.5h11M3 17.5h11" />
          <path d="M14 6.5l3 11" opacity="0.5" />
        </g>
      )}
      {name === 'ai' && (
        <g {...common}>
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4l1.4-1.4M17 7l1.4-1.4" />
          <rect x="8" y="8" width="8" height="8" rx="2" />
          <circle cx="10.5" cy="11" r="0.7" fill="currentColor" stroke="none" />
          <circle cx="13.5" cy="11" r="0.7" fill="currentColor" stroke="none" />
          <path d="M10 14h4" opacity="0.7" />
        </g>
      )}
    </svg>
  )
}

export const ServiceIcon = memo(ServiceIconBase)
export default ServiceIcon
