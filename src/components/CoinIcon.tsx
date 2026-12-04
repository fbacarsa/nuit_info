type Props = {
  className?: string
}

export function CoinIcon({ className = 'h-4 w-4' }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`coin-icon shrink-0 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" fill="#F5C451" stroke="#FFF3B0" strokeWidth="1" />
      <circle cx="12" cy="12" r="7" fill="none" stroke="#A36D10" strokeWidth="1" />
      <path
        d="M14.3 8.7c-.4-.6-1.1-1-2.2-1-1.3 0-2.1.6-2.1 1.5 0 2.3 4.4 1 4.4 3.4 0 1-.9 1.7-2.3 1.7-1.1 0-1.9-.4-2.4-1.2M12 6.5v11"
        stroke="#80550B"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.2"
      />
    </svg>
  )
}
