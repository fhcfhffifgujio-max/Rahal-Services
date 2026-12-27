interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-7 h-7' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1.25" opacity="0.85" />
      <path
        d="M18 5.5L21.2 14.8L30.5 18L21.2 21.2L18 30.5L14.8 21.2L5.5 18L14.8 14.8L18 5.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path d="M18 11.5L20 16L24.5 18L20 20L18 24.5L16 20L11.5 18L16 16L18 11.5Z" fill="#B38A4C" />
    </svg>
  );
}
