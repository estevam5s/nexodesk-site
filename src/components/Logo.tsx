import Link from 'next/link';

export function LogoMark({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <rect x="1" y="1" width="30" height="30" rx="8" fill="#0f8a6c" />
      <path d="M10.5 21.5v-11l11 11v-11" fill="none" stroke="#fff" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="16" r="2" fill="#ffd166" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="brand" aria-label="NexoDesk, página inicial">
      <LogoMark />
      <span>NexoDesk</span>
    </Link>
  );
}
