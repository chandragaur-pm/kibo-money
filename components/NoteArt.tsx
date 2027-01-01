// An original, voucher-style illustration: the Kibo Money logo and fine line
// patterns in stone grey. Deliberately not a copy of any real banknote: no
// portrait, monument, emblem, serial number, bank name or security feature,
// and it is labelled as an illustration.
const f = (n: number) => n.toFixed(1);

// Flower-shaped line pattern around the logo mark.
const rosette = (cx: number, cy: number, r: number, amp: number, petals: number, turn: number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 240; i++) {
    const t = (i / 240) * Math.PI * 2;
    const k = r + amp * Math.cos(petals * t + turn);
    pts.push(`${f(cx + k * Math.cos(t))},${f(cy + k * Math.sin(t))}`);
  }
  return `M${pts.join("L")}Z`;
};
// Gentle waves behind the numeral.
const wave = (k: number) => {
  const pts: string[] = [];
  for (let x = 207; x <= 436; x += 6) pts.push(`${x},${f(22 + k * 9 + 13 * Math.sin(x / 34 + k * 0.28))}`);
  return `M${pts.join("L")}`;
};

export default function NoteArt() {
  return (
    <svg className="noteart" viewBox="0 0 440 200" role="img" aria-label="Kibo Money illustration with the amount 500 rupees" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shift" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1782b8" />
          <stop offset="1" stopColor="#1f4278" />
        </linearGradient>
        <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1f3ee" />
          <stop offset=".55" stopColor="#dfe5dc" />
          <stop offset="1" stopColor="#e9ebcf" />
        </linearGradient>
        <linearGradient id="nleaf" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#2fae6e" />
          <stop offset="1" stopColor="#9be37a" />
        </linearGradient>
        <clipPath id="face"><rect x="4" y="4" width="432" height="192" rx="14" /></clipPath>
      </defs>
      <rect x="4" y="4" width="432" height="192" rx="14" fill="url(#stone)" />
      <g clipPath="url(#face)" fill="none" strokeWidth=".8">
        {Array.from({ length: 19 }, (_, k) => <path key={k} d={wave(k)} stroke={k % 3 === 1 ? "#b9c27a" : "#b3c0b3"} opacity=".75" />)}
        {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={rosette(101, 100, 78, 11, 12, (k * Math.PI) / 3)} stroke={k % 2 ? "#a9b46a" : "#9dafa1"} opacity=".8" />)}
        {[0, 1, 2].map((k) => <path key={k} d={rosette(101, 100, 98, 6, 18, (k * Math.PI * 2) / 3)} stroke="#b3c0b3" opacity=".7" />)}
      </g>
      <rect x="4" y="4" width="432" height="192" rx="14" fill="none" stroke="#a9b6ab" strokeWidth="2" />
      <rect x="14" y="14" width="412" height="172" rx="9" fill="none" stroke="#a9b6ab" strokeWidth="1.2" strokeDasharray="2 3" />
      <circle cx="101" cy="100" r="58" fill="#fff" stroke="#a9b6ab" />
      <g transform="translate(70,69) scale(.31)">
        <rect x="0" y="0" width="46" height="200" rx="9" fill="#1f4278" />
        <path d="M74 112 L150 191" stroke="#1f4278" strokeWidth="46" strokeLinecap="round" />
        <path d="M44 124 C62 52 116 6 196 0 C194 70 146 116 56 132 Z" fill="url(#nleaf)" />
      </g>
      <rect x="198" y="4" width="9" height="192" fill="url(#shift)" />
      <image href="/kibo-logo.svg" x="220" y="24" width="168" height="34" />
      <text x="220" y="122" fontSize="62" fontWeight="900" fill="url(#shift)" fontFamily="Inter, system-ui, sans-serif" letterSpacing="-2">₹500</text>
      <rect x="224" y="138" width="46" height="8" rx="2" fill="#e08a1a" />
      <text x="224" y="170" fontSize="9" fontWeight="600" fill="#3f4a45" fontFamily="Inter, system-ui, sans-serif" letterSpacing="1.3">ILLUSTRATION · NOT CURRENCY</text>
    </svg>
  );
}
