import type { ReactNode } from "react";

// Original illustrations for the home page, drawn in the Kibo palette.
// Decorative: the card text beside each one says the same thing in words.
const N = "#1f4278", B = "#1782b8", Y = "#ffd465", O = "#e08a1a", G = "#2fae6e", OL = "#7f9118", INK = "#1d2624", MUT = "#5b6864", LN = "#cfd8d4", RED = "#c2413a";

type Tone = "blue" | "yellow" | "olive" | "lavender" | "rose" | "slate";
const TONE: Record<Tone, string> = { blue: "#d9eef6", yellow: "#ffedbd", olive: "#e9eec0", lavender: "#e4dcf6", rose: "#f4e1d6", slate: "#dde5e9" };

const T = ({ x, y, s = 12, w = 700, f = INK, a = "start", children }: { x: number; y: number; s?: number; w?: number; f?: string; a?: "start" | "middle" | "end"; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={f} textAnchor={a}>{children}</text>
);
const Paper = ({ x, y, w, h, r = 10 }: { x: number; y: number; w: number; h: number; r?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill="#fff" stroke={LN} />
);
const Line = ({ x, y, w, c = LN, h = 6 }: { x: number; y: number; w: number; c?: string; h?: number }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />;
const Tick = ({ x, y, r = 10, c = G }: { x: number; y: number; r?: number; c?: string }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} /><path d={`M${x - r * 0.45} ${y} l${r * 0.33} ${r * 0.36} l${r * 0.6} ${-r * 0.68}`} fill="none" stroke="#fff" strokeWidth={r * 0.24} strokeLinecap="round" strokeLinejoin="round" /></g>
);
const Cross = ({ x, y, r = 10 }: { x: number; y: number; r?: number }) => (
  <g><circle cx={x} cy={y} r={r} fill={RED} /><path d={`M${x - r * 0.35} ${y - r * 0.35} l${r * 0.7} ${r * 0.7} m0 ${-r * 0.7} l${-r * 0.7} ${r * 0.7}`} stroke="#fff" strokeWidth={r * 0.24} strokeLinecap="round" /></g>
);
const Coin = ({ x, y, r = 16 }: { x: number; y: number; r?: number }) => (
  <g><circle cx={x} cy={y} r={r} fill={Y} stroke={O} strokeWidth={r * 0.13} /><T x={x} y={y + r * 0.38} s={r * 1.1} w={800} f="#7a4700" a="middle">₹</T></g>
);
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => `${(cx - r * Math.cos(a * Math.PI)).toFixed(1)} ${(cy - r * Math.sin(a * Math.PI)).toFixed(1)}`;
  return `M${p(a0)} A${r} ${r} 0 0 1 ${p(a1)}`;
};

const ART: Record<string, { tone: Tone; art: ReactNode }> = {
  cost: { tone: "blue", art: <>
    <circle cx="86" cy="80" r="42" fill="none" stroke={N} strokeWidth="22" />
    <circle cx="86" cy="80" r="42" fill="none" stroke={O} strokeWidth="22" pathLength={100} strokeDasharray="16 84" transform="rotate(-90 86 80)" />
    <circle cx="86" cy="80" r="42" fill="none" stroke={Y} strokeWidth="22" pathLength={100} strokeDasharray="5 95" transform="rotate(-32.4 86 80)" />
    <T x={86} y={88} s={24} w={800} f={N} a="middle">₹</T>
    {[["Loan", N], ["Interest", O], ["Fees + GST", Y]].map(([l, c], i) => <g key={l}><Paper x={160} y={28 + i * 36} w={132} h={28} r={14} /><circle cx={176} cy={42 + i * 36} r="6" fill={c} /><T x={190} y={46.5 + i * 36} s={13}>{l}</T></g>)}
  </> },
  score: { tone: "yellow", art: <>
    {[[0, .24, RED], [.26, .49, O], [.51, .74, "#c4cf4e"], [.76, 1, G]].map(([a, b, c], i) => <path key={i} d={arc(160, 124, 82, a as number, b as number)} fill="none" stroke={c as string} strokeWidth="22" />)}
    <path d="M160 124 L205 79" stroke={N} strokeWidth="7" strokeLinecap="round" /><circle cx="160" cy="124" r="11" fill={N} />
    <T x={78} y={146} s={12} f={MUT} a="middle">300</T><T x={242} y={146} s={12} f={MUT} a="middle">900</T>
  </> },
  safe: { tone: "rose", art: <>
    <rect x="52" y="14" width="96" height="150" rx="16" fill={N} /><rect x="59" y="22" width="82" height="150" rx="10" fill="#fff" />
    <Line x={68} y={36} w={40} /><Line x={68} y={128} w={60} /><Line x={68} y={142} w={44} />
    <rect x="92" y="52" width="176" height="58" rx="14" fill="#fff" stroke={RED} strokeWidth="2.5" />
    <T x={110} y={77} s={14} w={800}>Loan approved!</T><T x={110} y={97} s={12.5} f={MUT}>Pay ₹999 first to get it</T>
    <path d="M270 32 l22 38 h-44 z" fill={RED} stroke={RED} strokeWidth="6" strokeLinejoin="round" /><T x={270} y={66} s={24} w={800} f="#fff" a="middle">!</T>
  </> },
  rank: { tone: "olive", art: <>
    {[["1", "Lender A", 96, G], ["2", "Lender B", 124, B], ["3", "Lender C", 154, N]].map(([n, l, w, c], i) => <g key={i}>
      <Paper x={34} y={18 + i * 42} w={252} h={34} /><circle cx={54} cy={35 + i * 42} r="11" fill={i ? LN : Y} /><T x={54} y={39.5 + i * 42} s={12.5} w={800} a="middle">{n}</T>
      <T x={73} y={39.5 + i * 42} s={12.5}>{l}</T><Line x={138} y={31 + i * 42} w={(w as number) * .8} h={8} c={c as string} />
    </g>)}
  </> },
  apply: { tone: "blue", art: <>
    <path d="M118 48 h124 v70 a10 10 0 0 1 -10 10 h-104 a10 10 0 0 1 -10 -10 z" fill={N} /><path d="M118 50 L180 8 L242 50 z" fill={N} />
    <rect x="132" y="22" width="96" height="76" rx="8" fill="#fff" stroke={LN} /><Tick x={180} y={48} r={14} /><Line x={150} y={72} w={60} /><Line x={160} y={84} w={40} />
    <path d="M118 54 L180 98 L242 54 V118 a10 10 0 0 1 -10 10 h-104 a10 10 0 0 1 -10 -10 z" fill={B} /><path d="M120 124 L165 88 M240 124 L195 88" stroke={N} strokeOpacity=".35" strokeWidth="2.5" />
    <Coin x={74} y={84} r={18} /><Coin x={280} y={50} r={13} />
  </> },
  partner: { tone: "olive", art: <>
    {[["Lead added", 1], ["Papers checked", 1], ["Sent to lender", 0]].map(([l, d], i) => <g key={i}>
      <Paper x={128} y={18 + i * 42} w={166} h={34} />{d ? <Tick x={147} y={35 + i * 42} /> : <circle cx={147} cy={35 + i * 42} r="9" fill="none" stroke={O} strokeWidth="3" strokeDasharray="5 4" />}<T x={165} y={39.5 + i * 42} s={13}>{l}</T>
    </g>)}
    <Person x={18} y={38} k={.92} shirt={OL} skin="#b9794f" hair="#22252b" kind="agent" />
  </> },
  nohistory: { tone: "lavender", art: <>
    <path d="M76 40 a8 8 0 0 1 8 -8 h46 l12 14 h94 a8 8 0 0 1 8 8 v72 a8 8 0 0 1 -8 8 h-152 a8 8 0 0 1 -8 -8 z" fill="#8f7cc7" />
    <rect x="92" y="20" width="136" height="90" rx="8" fill="#fff" stroke={LN} /><T x={108} y={44} s={12} f={MUT}>Credit history</T>
    <rect x="108" y="56" width="104" height="30" rx="6" fill="none" stroke="#8f7cc7" strokeWidth="2" strokeDasharray="6 5" /><T x={160} y={76} s={13} f={MUT} a="middle">empty</T>
    <path d="M76 84 h168 v42 a8 8 0 0 1 -8 8 h-152 a8 8 0 0 1 -8 -8 z" fill="#a795d8" />
    <g transform="translate(238 92)"><circle r="20" fill="#fff" stroke={N} strokeWidth="6" /><path d="M15 15 L32 32" stroke={N} strokeWidth="9" strokeLinecap="round" /></g>
  </> },
  rejected: { tone: "rose", art: <>
    {[38, 124, 210].map((x, i) => <g key={x} transform={`rotate(${[-5, 2, 6][i]} ${x + 36} 76)`}><Paper x={x} y={26} w={74} h={98} /><Line x={x + 12} y={42} w={34} c={N} /><Line x={x + 12} y={56} w={50} /><Line x={x + 12} y={67} w={42} /><Cross x={x + 37} y={99} r={15} /></g>)}
  </> },
  papers: { tone: "yellow", art: <>
    {[[84, 30, -9], [94, 24, 6], [98, 20, -2]].map(([x, y, r], i) => <g key={i} transform={`rotate(${r} ${x + 45} ${y + 50})`}><Paper x={x} y={y} w={92} h={100} />{i === 2 && <><Line x={x + 14} y={y + 16} w={40} c={N} />{[32, 45, 58, 71].map((d, j) => <Line key={d} x={x + 14} y={y + d} w={[62, 54, 62, 36][j]} />)}</>}</g>)}
    <circle cx="224" cy="84" r="31" fill="#fff" stroke={O} strokeWidth="7" /><path d="M224 65 V85 L238 93" fill="none" stroke={N} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </> },
  consent: { tone: "blue", art: <>
    {[["Lender A", 1], ["Lender B", 0]].map(([l, on], i) => <g key={i}><Paper x={56} y={26 + i * 52} w={208} h={42} r={12} /><T x={74} y={52 + i * 52} s={14}>{l}</T>
      <rect x="204" y={36 + i * 52} width="44" height="23" rx="11.5" fill={on ? G : "#b3beb8"} /><circle cx={on ? 236 : 216} cy={47.5 + i * 52} r="8.5" fill="#fff" /></g>)}
  </> },
  fair: { tone: "olive", art: <>
    <path d="M160 28 V126 M122 130 H198" stroke={N} strokeWidth="7" strokeLinecap="round" /><path d="M88 46 H232" stroke={N} strokeWidth="6" strokeLinecap="round" /><circle cx="160" cy="28" r="8" fill={Y} stroke={O} strokeWidth="2" />
    {[88, 232].map((x) => <g key={x}><path d={`M${x} 46 L${x - 28} 92 M${x} 46 L${x + 28} 92`} stroke={MUT} strokeWidth="2" /><path d={`M${x - 34} 92 h68 a34 24 0 0 1 -68 0 z`} fill={B} /></g>)}
    <Coin x={88} y={78} r={13} /><Coin x={232} y={78} r={13} />
  </> },
  free: { tone: "yellow", art: <>
    <path d="M92 52 L122 22 H240 a10 10 0 0 1 10 10 V110 a10 10 0 0 1 -10 10 H122 L92 90 a26 26 0 0 1 0 -38 z" fill={N} /><circle cx="116" cy="71" r="8" fill={TONE.yellow} />
    <T x={188} y={80} s={42} w={800} f="#fff" a="middle">₹0</T><T x={188} y={102} s={12.5} f="#d9eef6" a="middle">for borrowers</T>
  </> },
  first: { tone: "olive", art: <>
    {[[62, 104, 22], [112, 84, 42], [162, 60, 66], [212, 32, 94]].map(([x, y, h], i) => <rect key={x} x={x} y={y} width="42" height={h} rx="6" fill={[LN, "#9fc3d8", B, N][i]} />)}
    <path d="M83 102 V74" stroke={G} strokeWidth="5" strokeLinecap="round" /><path d="M83 82 C83 62 97 54 112 53 C111 70 101 80 83 82 z" fill={G} /><path d="M83 90 C83 76 73 70 60 69 C61 82 69 90 83 90 z" fill="#9bd06f" />
  </> },
  flat: { tone: "blue", art: <>
    <rect x="76" y="82" width="58" height="44" rx="6" fill="#9fc3d8" /><rect x="186" y="46" width="58" height="80" rx="6" fill={O} />
    <T x={105} y={73} s={20} w={800} f={N} a="middle">10%</T><T x={215} y={37} s={20} w={800} f="#8a4a05" a="middle">~18%</T>
    <T x={105} y={144} s={12} f={MUT} a="middle">quoted</T><T x={215} y={144} s={12} f={MUT} a="middle">real</T><path d="M146 92 h26 m-9 -8 l9 8 l-9 8" fill="none" stroke={N} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </> },
  nocost: { tone: "lavender", art: <>
    <path d="M106 16 H214 V136 l-13.5 -10 l-13.5 10 l-13.5 -10 l-13.5 10 l-13.5 -10 l-13.5 10 l-13.5 -10 l-13.5 10 z" fill="#fff" stroke={LN} />
    <T x={120} y={40} s={12.5}>Interest</T><T x={200} y={40} s={12.5} f={G} w={800} a="end">₹0</T><T x={120} y={63} s={12.5}>Fee</T><T x={200} y={63} s={12.5} f={RED} w={800} a="end">₹ ?</T><T x={120} y={86} s={12.5}>GST</T><T x={200} y={86} s={12.5} f={RED} w={800} a="end">₹ ?</T><Line x={120} y={98} w={80} h={3} />
    <g transform="translate(232 104)"><circle r="21" fill="none" stroke={N} strokeWidth="6" /><path d="M16 16 L34 34" stroke={N} strokeWidth="9" strokeLinecap="round" /></g>
  </> },
  // Partners page
  portals: { tone: "rose", art: <>
    {[[22, 20], [122, 12], [222, 20], [68, 82], [176, 82]].map(([x, y], i) => <g key={i}><Paper x={x} y={y} w={78} h={56} r={7} /><path d={`M${x} ${y + 13} v-6 a7 7 0 0 1 7 -7 h64 a7 7 0 0 1 7 7 v6 z`} fill={[N, B, "#8f7cc7", OL, O][i]} /><rect x={x + 10} y={y + 21} width="20" height="26" rx="3" fill={Y} /><Line x={x + 38} y={y + 24} w={30} h={5} /><Line x={x + 38} y={y + 34} w={22} h={5} /></g>)}
  </> },
  status: { tone: "lavender", art: <>
    <rect x="98" y="8" width="124" height="170" rx="18" fill={N} /><rect x="106" y="17" width="108" height="160" rx="11" fill="#fff" />
    <rect x="62" y="30" width="104" height="30" rx="15" fill="#8f7cc7" /><T x={114} y={50} s={13} f="#fff" a="middle">Any update?</T>
    <rect x="154" y="70" width="110" height="30" rx="15" fill={LN} /><T x={209} y={90} s={13} a="middle">Let me check</T>
    <rect x="62" y="110" width="104" height="30" rx="15" fill="#8f7cc7" /><T x={114} y={130} s={13} f="#fff" a="middle">Any update?</T>
  </> },
  waiting: { tone: "yellow", art: <>
    <rect x="90" y="24" width="120" height="112" rx="12" fill="#fff" stroke={LN} /><path d="M90 52 V36 a12 12 0 0 1 12 -12 h96 a12 12 0 0 1 12 12 v16 z" fill={RED} /><path d="M118 16 v16 M182 16 v16" stroke={N} strokeWidth="6" strokeLinecap="round" /><T x={150} y={45} s={12.5} f="#fff" a="middle">Next month</T>
    {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={104 + c * 25} y={64 + r * 22} width="16" height="13" rx="3" fill={r === 2 && c === 3 ? Y : "#e6ebe9"} />))}
    <circle cx="226" cy="108" r="25" fill={Y} stroke={O} strokeWidth="3.5" /><T x={226} y={116} s={22} w={800} f="#7a4700" a="middle">₹?</T>
  </> },
  oneform: { tone: "blue", art: <>
    <Paper x={34} y={26} w={84} h={100} /><Line x={48} y={42} w={36} c={N} />{[58, 74, 90].map((y) => <rect key={y} x="48" y={y} width="56" height="10" rx="3" fill="none" stroke={LN} strokeWidth="2" />)}<rect x="48" y="107" width="34" height="10" rx="5" fill={G} />
    <path d="M118 76 H150 M150 76 C172 76 166 36 190 36 M150 76 H190 M150 76 C172 76 166 116 190 116" fill="none" stroke={N} strokeWidth="3" strokeLinecap="round" />
    {["Lender A", "Lender B", "Lender C"].map((l, i) => <g key={l}><Paper x={192} y={21 + i * 40} w={94} h={30} r={15} /><T x={239} y={40.5 + i * 40} s={13} a="middle">{l}</T></g>)}
  </> },
  verify: { tone: "lavender", art: <>
    <rect x="56" y="10" width="100" height="160" rx="16" fill={N} /><rect x="63" y="18" width="86" height="156" rx="10" fill="#fff" /><T x={106} y={42} s={12} a="middle">Your code</T>
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x={70 + i * 19} y="52" width="15" height="20" rx="4" fill={TONE.lavender} /><circle cx={77.5 + i * 19} cy="62" r="3" fill={N} /></g>)}<Line x={74} y={86} w={64} /><rect x="74" y="102" width="64" height="20" rx="10" fill={G} /><T x={106} y={116} s={11.5} f="#fff" a="middle">I agree</T>
    <path d="M222 24 L264 40 V74 C264 102 244 118 222 128 C200 118 180 102 180 74 V40 z" fill={B} /><path d="M202 76 l14 15 l27 -31" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
  </> },
  track: { tone: "olive", art: <>
    <path d="M62 62 H258" stroke={LN} strokeWidth="7" strokeLinecap="round" /><path d="M62 62 H160" stroke={G} strokeWidth="7" strokeLinecap="round" />
    <Tick x={62} y={62} r={17} /><Tick x={160} y={62} r={17} /><circle cx="258" cy="62" r="17" fill="#fff" stroke={O} strokeWidth="4" strokeDasharray="7 5" />
    <T x={62} y={104} s={13} a="middle">Applied</T><T x={160} y={104} s={13} a="middle">Approved</T><T x={258} y={104} s={13} a="middle">Disbursed</T>
  </> },
  ledger: { tone: "yellow", art: <>
    <Paper x={50} y={18} w={186} h={116} /><path d="M50 44 V28 a10 10 0 0 1 10 -10 h166 a10 10 0 0 1 10 10 v16 z" fill={N} /><T x={66} y={36} s={12.5} f="#fff">Case</T><T x={200} y={36} s={12.5} f="#fff" a="end">Payout</T>
    {[0, 1, 2].map((i) => <g key={i}><Line x={66} y={57 + i * 27} w={[64, 50, 58][i]} /><T x={186} y={65 + i * 27} s={14} w={800}>₹</T><Tick x={214} y={60 + i * 27} r={9} /></g>)}
    <Coin x={252} y={110} r={21} />
  </> },
  register: { tone: "blue", art: <>
    <rect x="70" y="24" width="180" height="106" rx="14" fill="#fff" stroke={LN} /><rect x="86" y="42" width="58" height="68" rx="10" fill={TONE.olive} /><svg x="86" y="42" width="58" height="68" viewBox="4 10 104 122"><Person x={2} y={4} shirt={OL} skin="#b9794f" hair="#22252b" kind="agent" /></svg>
    <T x={158} y={58} s={13}>Partner</T><Line x={158} y={68} w={74} /><Line x={158} y={82} w={54} /><rect x="158" y="96" width="62" height="18" rx="9" fill={G} /><T x={189} y={109} s={11.5} f="#fff" a="middle">Verified</T>
  </> },
  lead: { tone: "lavender", art: <>
    <svg x="26" y="32" width="106" height="120" viewBox="0 0 110 124"><Person x={0} y={-8} shirt="#7a63bd" skin="#a86a45" hair="#1f1a1c" kind="tailor" /></svg>
    <path d="M150 24 h124 a12 12 0 0 1 12 12 v56 a12 12 0 0 1 -12 12 h-106 l-18 16 v-16 a12 12 0 0 1 -12 -12 v-56 a12 12 0 0 1 12 -12 z" fill="#fff" stroke={LN} /><T x={154} y={46} s={11} f={MUT}>SMS from Kibo Money</T><Line x={154} y={56} w={112} /><rect x="154" y="72" width="112" height="22" rx="11" fill={B} /><T x={210} y={87.5} s={12} f="#fff" a="middle">Choose lenders</T>
  </> },
  earn: { tone: "olive", art: <>
    {[[58, 92, 34], [104, 72, 54], [150, 48, 78]].map(([x, y, h], i) => <rect key={x} x={x} y={y} width="36" height={h} rx="6" fill={["#9fc3d8", B, N][i]} />)}
    <path d="M58 72 L112 48 L176 22 m-17 -3 l17 3 l-7 16" fill="none" stroke={G} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><Coin x={232} y={104} r={22} /><Coin x={264} y={70} r={17} /><Coin x={220} y={56} r={13} />
  </> },
};

type Kind = "shop" | "rider" | "tailor" | "agent";
function Person({ x, y, k = 1, shirt, skin, hair, kind }: { x: number; y: number; k?: number; shirt: string; skin: string; hair: string; kind: Kind }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {kind === "tailor" && <path d="M26 44 C22 10 82 10 80 44 C82 62 84 74 78 82 H30 C22 72 25 60 26 44 z" fill={hair} />}
      <path d="M6 132 C6 98 24 88 42 84 H66 C84 88 102 98 102 132 z" fill={shirt} />
      <path d="M44 70 h20 v16 a10 10 0 0 1 -20 0 z" fill={skin} /><path d="M44 76 q10 9 20 0 v5 q-10 9 -20 0 z" fill="#000" opacity=".12" />
      <ellipse cx="54" cy="50" rx="21" ry="25" fill={skin} />
      {kind === "shop" && <><path d="M32 46 C30 18 78 18 76 46 C72 36 66 33 54 33 C42 33 36 36 32 46 z" fill={hair} /><path d="M44 60 q10 -7 20 0 q-10 3 -20 0 z" fill={hair} /></>}
      {kind === "agent" && <><path d="M32 47 C28 20 80 16 76 47 C73 38 64 38 50 32 C42 36 35 38 32 47 z" fill={hair} /><path d="M42 86 L54 102 L66 86" fill="#fff" /><path d="M54 100 l-5 8 l5 22 l5 -22 z" fill={N} /></>}
      {kind === "tailor" && <><path d="M32 48 C34 30 46 27 54 27 C62 27 74 30 76 48 C72 36 62 34 54 30 C46 34 36 36 32 48 z" fill={hair} /><circle cx="54" cy="39" r="2.2" fill={RED} /><path d="M36 86 C40 108 68 108 72 86" fill="none" stroke={Y} strokeWidth="6" strokeLinecap="round" /></>}
      {kind === "rider" && <><path d="M29 46 C27 12 81 12 79 46 L75 47 C72 38 66 36 54 36 C42 36 36 38 33 47 z" fill={O} /><path d="M49 17 h10 v19 h-10 z" fill="#fff" opacity=".85" /><path d="M33 46 C34 66 42 76 54 76 C66 76 74 66 75 46" fill="none" stroke="#33404a" strokeWidth="2.5" /></>}
      <circle cx="46" cy="49" r="2.4" fill="#22252b" /><circle cx="62" cy="49" r="2.4" fill="#22252b" />
      <path d="M47 64 q7 6 14 0" fill="none" stroke="#7a3b2a" strokeWidth="2.4" strokeLinecap="round" />
      {kind === "shop" && <path d="M30 92 V132 M78 92 V132 M30 110 H78" stroke="#fff" strokeWidth="5" opacity=".7" />}
    </g>
  );
}

export default function Art({ name }: { name: string }) {
  const a = ART[name];
  if (!a) return null;
  return <div className="art" style={{ background: TONE[a.tone] }}><svg viewBox="0 0 320 152" aria-hidden="true" focusable="false">{a.art}</svg></div>;
}

const PEOPLE: { kind: Kind; label: string; tone: Tone; shirt: string; skin: string; hair: string }[] = [
  { kind: "shop", label: "Runs a shop", tone: "yellow", shirt: N, skin: "#c98d62", hair: "#2a2523" },
  { kind: "tailor", label: "Works from home", tone: "lavender", shirt: "#7a63bd", skin: "#a86a45", hair: "#1f1a1c" },
  { kind: "rider", label: "Delivers for a living", tone: "blue", shirt: B, skin: "#8f5a3a", hair: "#1f1a1c" },
];
export function People() {
  return (
    <div className="people">
      {PEOPLE.map((p) => (
        <figure key={p.kind}>
          <svg viewBox="0 0 120 132" aria-hidden="true" style={{ background: TONE[p.tone] }}><Person x={6} y={4} shirt={p.shirt} skin={p.skin} hair={p.hair} kind={p.kind} /></svg>
          <figcaption>{p.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function PartnerFace() {
  return <svg className="pface" viewBox="0 0 120 132" aria-hidden="true" style={{ background: TONE.olive }}><Person x={6} y={4} shirt={OL} skin="#b9794f" hair="#22252b" kind="agent" /></svg>;
}
