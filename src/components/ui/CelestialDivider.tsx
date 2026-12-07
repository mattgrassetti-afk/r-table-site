export interface CelestialDividerProps {
  label?: string;
  className?: string;
}

export function CelestialDivider({
  label,
  className = "",
}: CelestialDividerProps) {
  return (
    <div
      role="separator"
      aria-label={label}
      className={`flex items-center justify-center gap-4 py-2 ${className}`}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-border-celestial to-accent-gold/55" />

      <span className="inline-flex items-center gap-2.5 text-accent-gold shrink-0">
        <span className="h-1 w-1 rounded-full bg-accent-gold/60" />
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
            fill="currentColor"
          />
        </svg>
        {label && (
          <span className="astral-label text-accent-gold/90">{label}</span>
        )}
        <span className="h-1 w-1 rounded-full bg-accent-gold/60" />
      </span>

      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-border-celestial to-accent-gold/55" />
    </div>
  );
}
