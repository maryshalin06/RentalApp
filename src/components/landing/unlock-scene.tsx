"use client";

import { useEffect, useRef, useState } from "react";

/*
  Replaces the old scrolling banners. Plays once when scrolled into view:
  1. a renter taps a key fob on the smart lock and the door unlocks,
  2. the landlord waves from the doorway and both get a star rating,
  3. the view steps inside to a lit room with the app on a phone and four feature cards.
  Timings and motion live in globals.css under "Unlock scene".
*/

const FEATURES = [
  { title: "Two-way ratings", sub: "Both sides review, fairly." },
  { title: "Verified leases", sub: "Signed in the app." },
  { title: "Portable screening", sub: "One report you control." },
  { title: "AI repair triage", sub: "Sorted before you call." },
];

// Wall and floor shapes reach far past the 1200×560 artboard so wide or tall screens never show an edge.
const FAR = { x: -2000, w: 5200 };

export function UnlockScene() {
  const stageRef = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const sync = () => setCompact(media.matches);
    sync();
    media.addEventListener("change", sync);

    const stage = stageRef.current;
    if (!stage) return () => media.removeEventListener("change", sync);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true);
          observer.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    observer.observe(stage);

    return () => {
      media.removeEventListener("change", sync);
      observer.disconnect();
    };
  }, []);

  // Phones frame the middle of the artboard so the door, hand and phone stay large enough to read.
  const viewBox = compact ? "337 0 526 560" : "0 0 1200 560";

  return (
    <section
      ref={stageRef}
      aria-label="How RHRentalApp works, in one scene"
      className={`us-stage relative overflow-hidden bg-ink ${playing ? "us-play" : ""}`}
    >
      <ul className="sr-only">
        <li>Rent paid by bank transfer with a zero dollar fee.</li>
        {FEATURES.map((f) => (
          <li key={f.title}>
            {f.title}: {f.sub}
          </li>
        ))}
      </ul>

      <OutsideScene viewBox={viewBox} />
      <RoomScene viewBox={viewBox} compact={compact} />
      <div className="us-flash" aria-hidden="true" />
    </section>
  );
}

function OutsideScene({ viewBox }: { viewBox: string }) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <g className="us-camera">
        <rect x={FAR.x} y="-2000" width={FAR.w} height="2470" fill="#0F1C18" />
        <rect x="370" y="56" width="460" height="414" rx="6" fill="#1A3029" />
        <path d="M370 140 H830 M370 220 H830 M370 300 H830 M370 380 H830" stroke="#13221D" strokeWidth="3" />
        <rect className="tw" x="400" y="150" width="58" height="78" rx="4" fill="#D4FF3F" />
        <rect className="tw t2" x="742" y="150" width="58" height="78" rx="4" fill="#D4FF3F" />
        <rect x={FAR.x} y="470" width={FAR.w} height="2000" fill="#0B1411" />
        <path
          d={`M${FAR.x} 470 H${FAR.x + FAR.w}`}
          stroke="#D4FF3F"
          strokeOpacity=".3"
          strokeWidth="2"
          strokeDasharray="14 12"
        />

        <polygon className="us-spill" points="500,470 700,470 860,560 340,560" fill="#D4FF3F" />

        <rect x="484" y="96" width="232" height="374" rx="6" fill="#24473C" />
        <rect x="500" y="112" width="200" height="358" fill="#0B1411" />
        <rect className="us-light" x="500" y="112" width="200" height="358" fill="#D4FF3F" />

        <Landlord />
        <Door />

        <rect x="466" y="470" width="268" height="14" fill="#24473C" />
        <rect x="532" y="462" width="136" height="8" rx="2" fill="#FF6B4A" />
        <rect x="424" y="420" width="36" height="50" rx="4" fill="#FF6B4A" />
        <g className="sway">
          <circle cx="442" cy="402" r="24" fill="#2F5A4C" />
          <circle cx="428" cy="388" r="14" fill="#2F5A4C" />
        </g>

        <circle className="us-ripple" cx="668" cy="262" r="12" fill="none" stroke="#D4FF3F" strokeWidth="2" />
        <circle className="us-ripple us-r2" cx="668" cy="262" r="12" fill="none" stroke="#D4FF3F" strokeWidth="2" />
        <g className="us-bubble">
          <rect x="694" y="196" width="84" height="24" rx="12" fill="#D4FF3F" />
          <text x="736" y="212" textAnchor="middle" className="font-sans" fontWeight="700" fontSize="10.5" fill="#0B1411">
            Unlocked ✓
          </text>
        </g>

        <g className="us-stars us-s1">
          <rect x="532" y="124" width="136" height="44" rx="14" fill="#0B1411" />
          <text x="600" y="141" textAnchor="middle" className="font-sans" fontWeight="700" fontSize="10" letterSpacing="1" fill="#C9D4CF">
            LANDLORD
          </text>
          <text x="600" y="160" textAnchor="middle" fontSize="16" letterSpacing="2" fill="#D4FF3F">
            ★★★★★
          </text>
        </g>
        <g className="us-stars us-s2">
          <rect x="722" y="372" width="136" height="44" rx="14" fill="#F3F5F0" />
          <text x="790" y="389" textAnchor="middle" className="font-sans" fontWeight="700" fontSize="10" letterSpacing="1" fill="#44544E">
            RENTER
          </text>
          <text x="790" y="408" textAnchor="middle" fontSize="16" letterSpacing="2" fill="#FF6B4A">
            ★★★★★
          </text>
        </g>
        <text
          className="us-caption font-serif"
          x="600"
          y="510"
          textAnchor="middle"
          fontStyle="italic"
          fontSize="34"
          fill="#F3F5F0"
        >
          Rate each other. Fairly.
        </text>

        <Hand />
      </g>
    </svg>
  );
}

function Door() {
  return (
    <g className="us-door">
      <rect x="500" y="112" width="200" height="358" fill="#2F5A4C" />
      <rect x="522" y="134" width="156" height="118" rx="6" fill="none" stroke="#24473C" strokeWidth="4" />
      <rect x="522" y="300" width="156" height="148" rx="6" fill="none" stroke="#24473C" strokeWidth="4" />
      <rect x="560" y="176" width="44" height="26" rx="5" fill="#F3F5F0" />
      <text x="582" y="195" textAnchor="middle" className="font-display" fontWeight="800" fontSize="16" fill="#0B1411">
        2B
      </text>
      <rect x="648" y="318" width="34" height="10" rx="5" fill="#F3F5F0" />
      <circle cx="654" cy="323" r="8" fill="#F3F5F0" />
      {/* smart lock reader */}
      <rect x="650" y="226" width="36" height="64" rx="9" fill="#0B1411" stroke="#D4FF3F" strokeOpacity=".35" strokeWidth="1.5" />
      <circle className="us-led" cx="658" cy="236" r="3.5" fill="#FF6B4A" />
      <g fill="none" stroke="#F3F5F0" strokeWidth="1.6" strokeLinecap="round">
        <rect x="672" y="236" width="8" height="6" rx="1.2" />
        <path className="us-shackle" d="M673.5 236 v-2.2 a2.5 2.5 0 0 1 5 0 v2.2" />
      </g>
      <path
        d="M660 262 a6 6 0 0 1 0 8 M664 258 a11 11 0 0 1 0 16 M668 254 a16 16 0 0 1 0 24"
        fill="none"
        stroke="#9AA8A2"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </g>
  );
}

function Landlord() {
  return (
    <g className="us-landlord">
      <rect x="574" y="392" width="22" height="78" rx="10" fill="#0B1411" />
      <rect x="604" y="392" width="22" height="78" rx="10" fill="#0B1411" />
      <rect x="560" y="250" width="80" height="156" rx="32" fill="#24473C" />
      <path d="M588 252 L600 278 L612 252" fill="none" stroke="#F3F5F0" strokeWidth="4" strokeLinejoin="round" />
      <rect x="550" y="262" width="18" height="96" rx="9" fill="#24473C" />
      <circle cx="559" cy="362" r="9" fill="#8D5A3B" />
      <g className="us-wave">
        <rect x="632" y="196" width="18" height="74" rx="9" fill="#24473C" />
        <circle cx="641" cy="192" r="10" fill="#8D5A3B" />
      </g>
      <circle cx="600" cy="220" r="26" fill="#8D5A3B" />
      <path d="M574 214 a26 26 0 0 1 52 0 q-14 -8 -26 -6 q-14 2 -26 6z" fill="#0B1411" />
      <circle cx="591" cy="222" r="2.4" fill="#0B1411" />
      <circle cx="609" cy="222" r="2.4" fill="#0B1411" />
      <path d="M592 232 q8 7 16 0" fill="none" stroke="#0B1411" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

/** The renter's hand holding a key fob. (0,0) is the fob's centre; CSS moves and turns it. */
function Hand() {
  return (
    <g className="us-hand" transform="translate(1800 820)">
      <rect x="150" y="-44" width="320" height="124" rx="14" fill="#FF6B4A" />
      <rect x="144" y="-46" width="24" height="128" rx="6" fill="#F3F5F0" />
      <rect x="62" y="-36" width="100" height="108" rx="38" fill="#E9B48F" />
      <rect x="-24" y="-15" width="46" height="30" rx="9" fill="#D4FF3F" stroke="#0B1411" strokeWidth="2" />
      <path d="M-12 -4 a5 5 0 0 1 0 8 M-6 -8 a10 10 0 0 1 0 16" fill="none" stroke="#0B1411" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="24" cy="0" r="5" fill="none" stroke="#9AA8A2" strokeWidth="2.5" />
      <rect x="48" y="46" width="52" height="20" rx="10" fill="#DDA27C" />
      <rect x="34" y="28" width="64" height="22" rx="11" fill="#E3AB85" />
      <rect x="6" y="10" width="82" height="22" rx="11" fill="#E9B48F" />
      <rect x="4" y="-34" width="74" height="22" rx="11" fill="#F0BF9B" />
      <path d="M80 -12 q10 4 18 0 M86 32 q8 3 14 0" fill="none" stroke="#C98E68" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function RoomScene({ viewBox, compact }: { viewBox: string; compact: boolean }) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <g className="us-room">
        <rect x={FAR.x} y="-2000" width={FAR.w} height="2470" fill="#1A3029" />
        <rect x={FAR.x} y="470" width={FAR.w} height="2000" fill="#13221D" />
        <path d={`M${FAR.x} 470 H${FAR.x + FAR.w}`} stroke="#24473C" strokeWidth="4" />
        <rect x="528" y="28" width="144" height="96" rx="8" fill="#D4FF3F" opacity=".85" />
        <path d="M600 28 V124 M528 76 H672" stroke="#1A3029" strokeWidth="6" />
        <ellipse cx="600" cy="520" rx="300" ry="30" fill="#FF6B4A" opacity=".75" />
        <rect x="70" y="392" width="330" height="70" rx="22" fill="#24473C" />
        <rect x="86" y="368" width="298" height="44" rx="18" fill="#2F5A4C" />
        <rect x="90" y="462" width="12" height="14" fill="#0B1411" />
        <rect x="368" y="462" width="12" height="14" fill="#0B1411" />
        <path d="M452 470 V330" stroke="#9AA8A2" strokeWidth="4" />
        <path className="tw" d="M426 330 H478 L466 292 H438 Z" fill="#D4FF3F" />
        <rect x="1020" y="420" width="44" height="52" rx="5" fill="#FF6B4A" />
        <g className="sway">
          <circle cx="1042" cy="398" r="30" fill="#2F5A4C" />
          <circle cx="1024" cy="376" r="18" fill="#2F5A4C" />
        </g>

        {compact ? <CompactFrames /> : <WallFrames />}
        <g transform={compact ? "translate(0 44)" : undefined}>
          <Phone />
        </g>
      </g>
    </svg>
  );
}

const FRAME_ICONS = [
  // two-way ratings: star
  (cx: number, cy: number) => (
    <>
      <circle cx={cx} cy={cy} r="24" fill="#FF6B4A" />
      <path
        d={`M${cx} ${cy - 12} l3.5 7.5 8 1 -6 5.5 1.5 8 -7 -4 -7 4 1.5 -8 -6 -5.5 8 -1z`}
        fill="#0B1411"
      />
    </>
  ),
  // verified leases: tick
  (cx: number, cy: number) => (
    <>
      <circle cx={cx} cy={cy} r="24" fill="#0B1411" />
      <path
        d={`M${cx - 10} ${cy} l7 7 13 -14`}
        fill="none"
        stroke="#D4FF3F"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  // portable screening: shield
  (cx: number, cy: number) => (
    <>
      <circle cx={cx} cy={cy} r="24" fill="#D4FF3F" />
      <path
        d={`M${cx} ${cy - 13} l11 4 v8 c0 7 -5 11 -11 13 c-6 -2 -11 -6 -11 -13 v-8 z`}
        fill="none"
        stroke="#0B1411"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </>
  ),
  // AI repair triage: bolt
  (cx: number, cy: number) => (
    <>
      <circle cx={cx} cy={cy} r="24" fill="#0B1411" />
      <path d={`M${cx + 3} ${cy - 14} l-10 16 h9 l-3 13 10 -17 h-9 z`} fill="#FF6B4A" />
    </>
  ),
];

const FRAME_STYLES = [
  { fill: "#F3F5F0", stroke: "#0B1411", title: "#0B1411", sub: "#44544E" },
  { fill: "#D4FF3F", stroke: "#0B1411", title: "#0B1411", sub: "#1C2B26" },
  { fill: "#0B1411", stroke: "#D4FF3F", title: "#F3F5F0", sub: "#C9D4CF" },
  { fill: "#FF6B4A", stroke: "#0B1411", title: "#0B1411", sub: "#1C2B26" },
];

/** Desktop: four framed cards hung on the walls either side of the phone. */
function WallFrames() {
  const spots = [
    { x: 70, y: 90, h: 112 },
    { x: 110, y: 250, h: 100 },
    { x: 840, y: 90, h: 112 },
    { x: 800, y: 250, h: 100 },
  ];
  return (
    <>
      {FEATURES.map((f, i) => {
        const { x, y, h } = spots[i];
        const s = FRAME_STYLES[i];
        const cy = y + h / 2;
        const hook = x + 145;
        return (
          <g key={f.title} className={`us-frame us-f${i + 1}`}>
            <path d={`M${hook} ${y - 26} L${hook - 35} ${y} M${hook} ${y - 26} L${hook + 35} ${y}`} stroke="#9AA8A2" strokeWidth="2" />
            <rect x={x} y={y} width="290" height={h} rx="16" fill={s.fill} stroke={s.stroke} strokeWidth="3" />
            {FRAME_ICONS[i](x + 46, cy)}
            <text x={x + 84} y={cy - 6} className="font-display" fontWeight="800" fontSize="20" fill={s.title}>
              {f.title}
            </text>
            <text x={x + 84} y={cy + 18} className="font-sans" fontSize="13" fill={s.sub}>
              {f.sub}
            </text>
          </g>
        );
      })}
    </>
  );
}

/** Phones: the four cards sit in a 2×2 grid above the phone. */
function CompactFrames() {
  const spots = [
    { x: 345, y: 22 },
    { x: 605, y: 22 },
    { x: 345, y: 102 },
    { x: 605, y: 102 },
  ];
  return (
    <>
      {FEATURES.map((f, i) => {
        const { x, y } = spots[i];
        const s = FRAME_STYLES[i];
        return (
          <g key={f.title} className={`us-frame us-f${i + 1}`}>
            <rect x={x} y={y} width="250" height="70" rx="14" fill={s.fill} stroke={s.stroke} strokeWidth="3" />
            <g transform={`translate(${x + 34} ${y + 35}) scale(.75) translate(${-(x + 34)} ${-(y + 35)})`}>
              {FRAME_ICONS[i](x + 34, y + 35)}
            </g>
            <text x={x + 64} y={y + 42} className="font-display" fontWeight="800" fontSize="19" fill={s.title}>
              {f.title}
            </text>
          </g>
        );
      })}
    </>
  );
}

function Phone() {
  return (
    <g className="us-phone">
      <rect x="506" y="150" width="188" height="360" rx="30" fill="#0B1411" stroke="#F3F5F0" strokeWidth="3" />
      <rect x="518" y="162" width="164" height="336" rx="22" fill="#F3F5F0" />
      <rect x="578" y="170" width="44" height="8" rx="4" fill="#0B1411" />
      <text x="532" y="204" className="font-display" fontWeight="800" fontSize="14" fill="#0B1411">
        RHRentalApp
      </text>
      <PhoneRow y={216} step={1} title="Rent sent" sub="Fee: $0.00" />
      <PhoneRow y={282} step={2} title="Lease signed" sub="Unit 2B" />
      <g className="us-row us-w3">
        <rect x="528" y="348" width="144" height="56" rx="12" fill="#0B1411" />
        <circle cx="550" cy="376" r="12" fill="#24473C" />
        <rect x="545" y="376" width="10" height="7" rx="1.5" fill="none" stroke="#D4FF3F" strokeWidth="1.8" />
        <path d="M547 376 v-2.5 a3 3 0 0 1 6 0 v2.5" fill="none" stroke="#D4FF3F" strokeWidth="1.8" />
        <text x="570" y="372" className="font-sans" fontWeight="700" fontSize="12" fill="#F3F5F0">
          Review sealed
        </text>
        <text x="570" y="388" className="font-sans" fontSize="11" fill="#C9D4CF">
          Unlocks together
        </text>
      </g>
      <g className="us-row us-w4">
        <rect x="528" y="420" width="144" height="40" rx="20" fill="#FF6B4A" />
        <text x="600" y="445" textAnchor="middle" className="font-sans" fontWeight="700" fontSize="12" fill="#0B1411">
          Pay rent · $0 fee
        </text>
      </g>
    </g>
  );
}

function PhoneRow({ y, step, title, sub }: { y: number; step: number; title: string; sub: string }) {
  const cy = y + 28;
  return (
    <g className={`us-row us-w${step}`}>
      <rect x="528" y={y} width="144" height="56" rx="12" fill="#FFFFFF" stroke="#DCE3E0" />
      <circle cx="550" cy={cy} r="12" fill="#D4FF3F" />
      <path
        d={`M544 ${cy} l4 4 8 -8`}
        fill="none"
        stroke="#0B1411"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="570" y={cy - 4} className="font-sans" fontWeight="700" fontSize="12" fill="#0B1411">
        {title}
      </text>
      <text x="570" y={cy + 12} className="font-sans" fontSize="11" fill="#44544E">
        {sub}
      </text>
    </g>
  );
}
