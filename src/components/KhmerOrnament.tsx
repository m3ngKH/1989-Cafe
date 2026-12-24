interface KhmerOrnamentProps {
  tone?: 'gold' | 'burgundy' | 'cream';
  className?: string;
}

/** Subtle Angkor/Kbach-inspired geometric hairline divider for editorial section breaks. */
export function KhmerOrnament({ tone = 'gold', className = '' }: KhmerOrnamentProps) {
  const strokeColor =
    tone === 'burgundy' ? '#581F2B' : tone === 'cream' ? '#F2E6CE' : '#B18A50';

  return (
    <div
      className={`flex items-center justify-center gap-3 select-none ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px w-12 sm:w-20 opacity-65"
        style={{ backgroundColor: strokeColor }}
      />
      <svg
        width="44"
        height="16"
        viewBox="0 0 44 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 opacity-85"
      >
        {/* Central diamond lotus motif inspired by traditional Khmer frieze lines */}
        <path
          d="M22 1L27.5 8L22 15L16.5 8L22 1Z"
          stroke={strokeColor}
          strokeWidth="1"
        />
        <path
          d="M22 4.5L24.5 8L22 11.5L19.5 8L22 4.5Z"
          fill={strokeColor}
          fillOpacity="0.28"
          stroke={strokeColor}
          strokeWidth="0.75"
        />
        <path
          d="M14 8C11 5.5 7 5.5 3 8C7 10.5 11 10.5 14 8Z"
          stroke={strokeColor}
          strokeWidth="0.85"
        />
        <path
          d="M30 8C33 5.5 37 5.5 41 8C37 10.5 33 10.5 30 8Z"
          stroke={strokeColor}
          strokeWidth="0.85"
        />
        <circle cx="1.5" cy="8" r="1" fill={strokeColor} />
        <circle cx="42.5" cy="8" r="1" fill={strokeColor} />
      </svg>
      <span
        className="h-px w-12 sm:w-20 opacity-65"
        style={{ backgroundColor: strokeColor }}
      />
    </div>
  );
}
