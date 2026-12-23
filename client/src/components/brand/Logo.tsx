/** The uncle on a coin: spectacles and a moustache. */
export function UncleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill="#f9b417" />
      <g fill="none" stroke="#261310" strokeWidth="4" strokeLinecap="round">
        <circle cx="20.5" cy="25" r="8.5" />
        <circle cx="43.5" cy="25" r="8.5" />
        <path d="M29 24q3-2.6 6 0" />
      </g>
      <path fill="#261310" d="M32 41.5c-3.2-4.6-9.4-5-13-1.4-2.4 2.4-5.4 3-8.6 1.2 2 6.600 7.800 9.700 13.300 8.500 3.700-.8 6.600-2.800 8.300-5.600 1.700 2.800 4.600 4.800 8.300 5.600 5.500 1.200 11.300-1.900 13.300-8.500-3.200 1.800-6.200 1.200-8.600-1.200-3.600-3.600-9.800-3.200-13 1.400Z" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <UncleMark className="logo-mark size-9" />
      <span className="text-xl font-extrabold tracking-[-0.035em]">RupeeUncle</span>
    </span>
  );
}
