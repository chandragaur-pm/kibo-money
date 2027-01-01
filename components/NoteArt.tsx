// An original, note-shaped illustration in the Kibo palette (cream paper, with a
// sky-to-navy numeral). It is not a copy of any real banknote:
// no portrait, no monument, no security features, and it is labelled as an
// illustration. Purely decorative.
export default function NoteArt() {
  const arcs = [30, 52, 74, 96, 118, 140];
  return (
    <svg className="noteart" viewBox="0 0 440 200" role="img" aria-label="Kibo Money illustration with the amount 500 rupees" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shift" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1782b8" />
          <stop offset="1" stopColor="#1f4278" />
        </linearGradient>
        <linearGradient id="thread" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1782b8" />
          <stop offset="1" stopColor="#1f4278" />
        </linearGradient>
        <clipPath id="face"><rect x="4" y="4" width="432" height="192" rx="14" /></clipPath>
      </defs>
      <rect x="4" y="4" width="432" height="192" rx="14" fill="#ffffff" stroke="#c9d1cd" strokeWidth="2" />
      <g clipPath="url(#face)" fill="none" stroke="#e3e9e6" strokeWidth="1.2">
        {arcs.map((r) => <circle key={r} cx="96" cy="100" r={r} />)}
        {arcs.map((r) => <circle key={"b" + r} cx="380" cy="30" r={r * 0.7} />)}
      </g>
      <rect x="14" y="14" width="412" height="172" rx="9" fill="none" stroke="#c9d1cd" strokeWidth="1.2" strokeDasharray="2 3" />
      {/* watermark window: our own mark, not a portrait */}
      <ellipse cx="96" cy="100" rx="54" ry="64" fill="#eef1ef" stroke="#c9d1cd" />
      <g transform="translate(66,70) scale(0.3)" opacity=".75">
        <rect x="0" y="0" width="46" height="200" rx="9" fill="#8d9c95" />
        <path d="M74 112 L150 191" stroke="#8d9c95" strokeWidth="46" strokeLinecap="round" />
        <path d="M44 124 C62 52 116 6 196 0 C194 70 146 116 56 132 Z" fill="#b3c13f" />
      </g>
      {/* security-thread style strip */}
      <rect x="198" y="4" width="9" height="192" fill="url(#thread)" opacity=".85" />
      {/* the numeral */}
      <text x="222" y="118" fontSize="62" fontWeight="900" fill="url(#shift)" fontFamily="Inter, system-ui, sans-serif" letterSpacing="-2">₹500</text>
      <text x="222" y="50" fontSize="9" fontWeight="800" fill="#555a63" fontFamily="Inter, system-ui, sans-serif" letterSpacing=".8">KIBO MONEY · KIBO MEANS HOPE</text>
      <rect x="224" y="136" width="46" height="8" rx="2" fill="#e08a1a" />
      <text x="224" y="170" fontSize="8.5" fill="#555a63" fontFamily="Inter, system-ui, sans-serif" letterSpacing="1.5">ILLUSTRATION · NOT CURRENCY</text>
    </svg>
  );
}
