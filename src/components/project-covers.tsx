// Decorative cover artwork for featured projects, drawn in SVG so it themes with light/dark
// and never shows real (private) product screens. All covers are aria-hidden.
import type { FeaturedProject } from "@/content/portfolio";

const frame = "block h-full w-auto max-w-full";

function SalesHub() {
  const stages = ["Lead", "Desking", "Trade-in", "Finance", "Contract"];
  return (
    <svg viewBox="0 0 400 300" className={frame} aria-hidden="true">
      <defs>
        <linearGradient id="sh-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--cover-a)" />
          <stop offset="1" stopColor="var(--cover-b)" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#sh-bg)" />
      {/* connecting line */}
      <path d="M48 150 H352" stroke="var(--cover-line)" strokeWidth="2" strokeDasharray="4 6" />
      {stages.map((s, i) => {
        const x = 48 + i * 76;
        const done = i < 4;
        return (
          <g key={s}>
            <circle cx={x} cy="150" r="13" fill={done ? "var(--cover-ink)" : "var(--cover-card)"} stroke="var(--cover-ink)" strokeWidth="2" />
            {done && <path d={`M${x - 5} 150 l4 4 l7 -8`} fill="none" stroke="var(--cover-card)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
            <text x={x} y="186" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--cover-ink)" fontFamily="var(--font-sans)">
              {s}
            </text>
          </g>
        );
      })}
      {/* customer card */}
      <g transform="translate(40 40)">
        <rect width="168" height="64" rx="10" fill="var(--cover-card)" />
        <circle cx="26" cy="32" r="14" fill="var(--cover-a)" />
        <rect x="50" y="20" width="84" height="8" rx="4" fill="var(--cover-ink)" opacity=".85" />
        <rect x="50" y="36" width="58" height="7" rx="3.5" fill="var(--cover-ink)" opacity=".35" />
      </g>
      <g transform="translate(232 40)">
        <rect width="128" height="64" rx="10" fill="var(--cover-card)" />
        <text x="16" y="28" fontSize="11" fill="var(--cover-ink)" opacity=".6" fontFamily="var(--font-sans)">Propensity</text>
        <rect x="16" y="38" width="96" height="8" rx="4" fill="var(--cover-ink)" opacity=".15" />
        <rect x="16" y="38" width="74" height="8" rx="4" fill="var(--cover-ink)" />
      </g>
      <g transform="translate(40 212)">
        <rect width="320" height="48" rx="10" fill="var(--cover-card)" />
        <rect x="16" y="18" width="120" height="12" rx="6" fill="var(--cover-ink)" opacity=".2" />
        <rect x="224" y="12" width="80" height="24" rx="12" fill="var(--cover-ink)" />
        <text x="264" y="28" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--cover-card)" fontFamily="var(--font-sans)">Sign</text>
      </g>
    </svg>
  );
}

function IqLive() {
  const shots = [
    { x: 318, y: 120, r: 12 },
    { x: 300, y: 165, r: 6 },
    { x: 340, y: 150, r: 18 },
    { x: 286, y: 108, r: 4 },
    { x: 330, y: 182, r: 8 },
  ];
  return (
    <svg viewBox="0 0 400 300" className={frame} aria-hidden="true">
      <defs>
        <linearGradient id="iq-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--cover-a)" />
          <stop offset="1" stopColor="var(--cover-b)" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#iq-bg)" />
      {/* half pitch */}
      <g fill="none" stroke="var(--cover-line)" strokeWidth="2">
        <rect x="24" y="44" width="352" height="212" rx="4" />
        <path d="M200 44 V256" />
        <circle cx="200" cy="150" r="34" />
        <rect x="316" y="94" width="60" height="112" />
        <rect x="352" y="124" width="24" height="52" />
        <rect x="24" y="94" width="60" height="112" />
      </g>
      {shots.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="var(--cover-ink)" opacity={0.25 + s.r / 30} />
      ))}
      {/* live pill */}
      <g transform="translate(24 14)">
        <rect width="58" height="22" rx="11" fill="var(--cover-card)" />
        <circle cx="14" cy="11" r="4" fill="#e5484d" />
        <text x="24" y="15" fontSize="11" fontWeight="700" fill="var(--cover-ink)" fontFamily="var(--font-sans)">LIVE</text>
      </g>
      <text x="376" y="30" textAnchor="end" fontSize="12" fontWeight="600" fill="var(--cover-ink)" fontFamily="var(--font-sans)">xG 1.84 – 0.62</text>
      {/* momentum line */}
      <g transform="translate(24 268)">
        <path d="M0 14 L40 10 L80 16 L120 6 L160 12 L200 2 L240 9 L280 4 L320 11 L352 6" fill="none" stroke="var(--cover-ink)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Kitbag() {
  return (
    <svg viewBox="0 0 400 300" className={frame} aria-hidden="true">
      <defs>
        <linearGradient id="kb-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--cover-a)" />
          <stop offset="1" stopColor="var(--cover-b)" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#kb-bg)" />
      <g fontFamily="var(--font-sans)">
        {/* buttons */}
        <rect x="36" y="40" width="104" height="36" rx="8" fill="var(--cover-ink)" />
        <text x="88" y="63" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--cover-card)">Primary</text>
        <rect x="152" y="40" width="104" height="36" rx="8" fill="var(--cover-card)" stroke="var(--cover-ink)" strokeWidth="2" />
        <text x="204" y="63" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--cover-ink)">Secondary</text>
        {/* toggle */}
        <rect x="280" y="44" width="56" height="28" rx="14" fill="var(--cover-ink)" />
        <circle cx="322" cy="58" r="10" fill="var(--cover-card)" />
        {/* input */}
        <rect x="36" y="96" width="220" height="40" rx="8" fill="var(--cover-card)" stroke="var(--cover-line)" strokeWidth="2" />
        <rect x="52" y="112" width="96" height="8" rx="4" fill="var(--cover-ink)" opacity=".3" />
        {/* checkbox list */}
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(280 ${98 + i * 22})`}>
            <rect width="16" height="16" rx="4" fill={i === 0 ? "var(--cover-ink)" : "var(--cover-card)"} stroke="var(--cover-ink)" strokeWidth="2" />
            {i === 0 && <path d="M4 8 l3 3 l5 -6" fill="none" stroke="var(--cover-card)" strokeWidth="2" strokeLinecap="round" />}
            <rect x="24" y="4" width="56" height="8" rx="4" fill="var(--cover-ink)" opacity=".35" />
          </g>
        ))}
        {/* card with tabs */}
        <rect x="36" y="156" width="328" height="108" rx="12" fill="var(--cover-card)" />
        {["Overview", "Players", "Events"].map((t, i) => (
          <g key={t}>
            <text x={60 + i * 86} y="184" fontSize="12" fontWeight={i === 0 ? 700 : 500} fill="var(--cover-ink)" opacity={i === 0 ? 1 : 0.55}>
              {t}
            </text>
          </g>
        ))}
        <rect x="56" y="192" width="64" height="3" rx="1.5" fill="var(--cover-ink)" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={60 + i * 74} y={248 - (i * 13 + 18)} width="44" height={i * 13 + 18} rx="4" fill="var(--cover-ink)" opacity={0.3 + i * 0.18} />
        ))}
      </g>
    </svg>
  );
}

const palettes: Record<FeaturedProject["cover"], string> = {
  saleshub: "cover-saleshub",
  iqlive: "cover-iqlive",
  kitbag: "cover-kitbag",
};

export function ProjectCover({ cover }: { cover: FeaturedProject["cover"] }) {
  return (
    <div
      className={`${palettes[cover]} flex aspect-[4/3] justify-center overflow-hidden rounded-xl bg-[linear-gradient(135deg,var(--cover-a),var(--cover-b))] sm:aspect-[16/7]`}
    >
      {cover === "saleshub" && <SalesHub />}
      {cover === "iqlive" && <IqLive />}
      {cover === "kitbag" && <Kitbag />}
    </div>
  );
}
