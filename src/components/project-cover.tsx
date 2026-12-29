/** Drawn covers for the projects that have no public page to photograph. */
export function ProjectCover({ kind }: { kind: "engine" | "radar" }) {
  if (kind === "engine") {
    const rows = [0, 1, 2, 3, 4, 5, 6];
    return (
      <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
        <rect width="640" height="360" fill="#151b1e" />
        <g stroke="#3d5a63" strokeWidth="1.5">
          {rows.map((r) => {
            const y = 210 + r * r * 4.2;
            return <line key={r} x1="0" x2="640" y1={y} y2={y} />;
          })}
          {Array.from({ length: 17 }, (_, i) => (
            <line key={i} x1={320 + (i - 8) * 22} y1="210" x2={320 + (i - 8) * 120} y2="360" />
          ))}
        </g>
        <g strokeLinejoin="round" stroke="#ff9a4d" strokeWidth="2.5">
          <path d="M320 84 L402 128 L320 172 L238 128 Z" fill="#ff9a4d" />
          <path d="M238 128 L320 172 L320 268 L238 224 Z" fill="#8c4a1c" />
          <path d="M402 128 L320 172 L320 268 L402 224 Z" fill="#c96a28" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="360" fill="#12282b" />
      <path d="M320 180 L320 20 A160 160 0 0 1 458.6 100 Z" fill="#5f9aa0" opacity="0.35" />
      <g fill="none" stroke="#5f9aa0" strokeWidth="1.5">
        <circle cx="320" cy="180" r="160" />
        <circle cx="320" cy="180" r="108" />
        <circle cx="320" cy="180" r="56" />
        <path d="M160 180 H480 M320 20 V340" />
      </g>
      <g fill="#ff9a4d">
        <circle cx="386" cy="92" r="9" />
        <circle cx="246" cy="142" r="6" />
        <circle cx="352" cy="262" r="7" />
        <circle cx="232" cy="236" r="4" />
      </g>
    </svg>
  );
}
