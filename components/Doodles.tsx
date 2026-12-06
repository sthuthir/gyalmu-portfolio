// Hand-drawn doodles from the Paper designs. Ink #1C1B19, red pen #B5342B, fig #5E3D52, butter #F1EBB4.
type P = { className?: string; style?: React.CSSProperties };

const INK = "#1C1B19";
const RED = "#B5342B";

export function Fig({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 160 160" fill="none" aria-hidden>
      <path d="M 84 42 C 74 44, 70 54, 66 62 C 48 76, 38 96, 44 116 C 50 136, 70 146, 88 144 C 110 142, 128 128, 128 106 C 128 86, 114 70, 100 62 C 96 54, 94 46, 86 42 Z" fill="#5E3D52" />
      <path d="M 80 38 C 70 40, 66 50, 62 58 C 44 72, 34 92, 40 112 C 46 132, 66 142, 84 140 C 106 138, 124 124, 124 102 C 124 82, 110 66, 96 58 C 92 50, 90 42, 82 37" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 80 38 C 80 30, 82 24, 86 19" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 86 26 C 96 13, 116 9, 127 15 C 121 30, 104 35, 87 28" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 90 27 C 100 22, 110 19, 121 16" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M 56 96 C 58 86, 62 80, 68 76 M 52 108 C 52 104, 53 100, 55 97" stroke="#F7F5EF" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Digicam({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 180 130" fill="none" aria-hidden>
      <path d="M 27 38 C 64 35, 122 36, 162 38 C 166 39, 168 43, 168 49 L 167 108 C 167 114, 163 116, 158 116 C 114 118, 64 117, 28 115 C 22 115, 20 111, 20 106 L 21 46 C 21 41, 23 38, 27 38 Z" fill="#F1EBB4" />
      <path d="M 22 34 C 60 30, 120 31, 158 33 C 162 34, 164 38, 164 44 L 163 104 C 163 110, 159 112, 154 112 C 110 114, 60 113, 24 111 C 18 111, 16 107, 16 102 L 17 42 C 17 37, 19 34, 23 34" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 96 72 C 96 88, 84 98, 70 98 C 54 98, 44 86, 44 72 C 44 57, 56 46, 71 46 C 86 46, 97 58, 95 75" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 82 72 C 82 80, 77 85, 70 85 C 62 85, 58 79, 58 72 C 58 65, 63 59, 70 59 C 78 59, 83 65, 81 74" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 120 46 L 146 45 L 147 59 L 121 60 Z" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M 128 33 C 128 26, 144 25, 145 33" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 154 22 L 162 13 M 160 30 L 172 28 M 145 18 L 147 7" stroke={RED} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Headphones({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 160 160" fill="none" aria-hidden>
      <path d="M 30 92 C 30 88, 34 86, 40 86 L 50 86 C 54 86, 56 90, 56 94 L 56 128 C 56 132, 52 134, 48 134 L 38 134 C 32 134, 30 130, 30 126 Z" fill={RED} fillOpacity="0.8" />
      <path d="M 112 94 C 112 90, 114 86, 120 86 L 130 86 C 136 86, 138 90, 138 94 L 138 126 C 138 132, 134 134, 130 134 L 120 134 C 114 134, 112 130, 112 126 Z" fill={RED} fillOpacity="0.8" />
      <path d="M 34 92 C 30 50, 52 24, 80 24 C 110 24, 132 50, 128 92" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 42 88 C 40 56, 58 34, 80 34 C 104 34, 122 56, 120 88" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 26 88 C 26 84, 30 82, 36 82 L 46 82 C 50 82, 52 86, 52 90 L 52 124 C 52 128, 48 130, 44 130 L 34 130 C 28 130, 26 126, 26 121 Z" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 108 90 C 108 86, 110 82, 116 82 L 126 82 C 132 82, 134 86, 134 90 L 134 122 C 134 128, 130 130, 126 130 L 116 130 C 110 130, 108 126, 108 121 Z" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M 148 52 L 147 18 C 151 24, 156 26, 158 33" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 148 52 C 148 57, 142 59, 139 56 C 136 52, 141 47, 147 50" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Yarn({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 170 160" fill="none" aria-hidden>
      <path d="M 132 92 C 132 120, 110 142, 82 142 C 54 142, 32 120, 32 92 C 32 64, 54 42, 82 42 C 110 42, 132 64, 132 92 Z" fill="#CFC9BC" />
      <path d="M 128 88 C 128 116, 106 138, 78 138 C 50 138, 28 116, 28 88 C 28 60, 50 38, 78 38 C 106 38, 129 60, 127 91" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M 36 66 C 60 80, 100 70, 122 62 M 30 92 C 60 104, 104 98, 126 86 M 40 118 C 64 126, 100 122, 116 112 M 60 42 C 50 70, 52 110, 66 136 M 96 40 C 110 70, 108 110, 92 136" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M 120 118 C 140 130, 152 148, 132 152 C 114 155, 120 140, 142 143 C 152 144, 158 148, 162 154" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 118 14 L 160 110" stroke="#5E3D52" strokeWidth="5" strokeLinecap="round" />
      <path d="M 118 14 C 112 10, 112 4, 120 5 C 123 6, 124 9, 122 12" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Loose ink rings drawn around the spinning CD. Re-draws itself when `key` changes. */
export function SpinScribbles({ className, style }: P) {
  const d = [
    "M 70 220 C 110 90, 300 10, 430 60 C 560 110, 600 290, 540 420 C 480 550, 300 600, 170 540 C 50 480, 10 330, 60 230 C 75 200, 100 170, 130 150",
    "M 470 80 C 580 160, 610 330, 560 440 C 510 540, 400 590, 290 585",
    "M 120 470 C 40 380, 40 210, 130 120 C 200 55, 300 35, 380 50",
    "M 524 466 C 474 540, 384 580, 300 578",
    "M 40 300 C 36 250, 46 200, 70 160",
  ];
  const w = [2, 1.6, 1.4, 1.4, 1.2];
  return (
    <svg className={className} style={style} viewBox="0 0 600 600" fill="none" aria-hidden>
      {d.map((path, i) => (
        <path key={i} d={path} pathLength={1} stroke={INK} strokeWidth={w[i]} strokeLinecap="round" style={{ animationDelay: `${i * 90}ms` }} />
      ))}
    </svg>
  );
}

export function ArrowLeft({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 56 24" fill="none" aria-hidden>
      <path d="M 52 12 C 38 10, 22 14, 6 12 M 14 4 C 11 7, 8 10, 5 12 C 8 15, 11 18, 14 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 56 24" fill="none" aria-hidden>
      <path d="M 4 12 C 18 14, 34 10, 50 12 M 42 4 C 45 7, 48 10, 51 12 C 48 15, 45 18, 42 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowDown({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 34 46" fill="none" aria-hidden>
      <path d="M 16 4 C 18 16, 15 28, 17 40 M 17 40 C 12 36, 8 33, 5 30 M 17 40 C 21 35, 25 32, 29 29" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Red-pen arrow curving down-left (the "that's me!" note). */
export function CurlyArrow({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 70 56" fill="none" aria-hidden>
      <path d="M 64 8 C 48 10, 26 22, 10 46 M 10 46 C 10 38, 12 32, 14 27 M 10 46 C 17 43, 23 42, 29 42" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Red-pen arrow pointing up-left (the "slides out of the sleeve" note). */
export function HookArrow({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 54 40" fill="none" aria-hidden>
      <path d="M 50 30 C 38 32, 20 26, 8 10 M 8 10 C 8 17, 9 22, 11 26 M 8 10 C 14 11, 19 13, 23 15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Underline({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 300 18" fill="none" aria-hidden preserveAspectRatio="none">
      <path d="M 4 10 C 60 4, 120 14, 180 8 C 220 4, 260 12, 296 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/** Hand-drawn stand-in until a real Spotify code image is uploaded. */
export function SpotifyCodeSketch({ className, style }: P) {
  return (
    <svg className={className} style={style} viewBox="0 0 242 56" fill="none" aria-hidden>
      <circle cx="26" cy="28" r="20" stroke={INK} strokeWidth="2.2" />
      <path d="M 15 22 C 22 19, 31 19, 38 23 M 16 29 C 22 27, 30 27, 36 30 M 18 35 C 23 34, 28 34, 33 36" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M 60 24 L 60 32 M 69 14 L 69 42 M 78 20 L 78 36 M 87 8 L 87 48 M 96 22 L 96 34 M 105 16 L 105 40 M 114 26 L 114 30 M 123 10 L 123 46 M 132 18 L 132 38 M 141 22 L 141 34 M 150 6 L 150 50 M 159 20 L 159 36 M 168 14 L 168 42 M 177 24 L 177 32 M 186 12 L 186 44 M 195 18 L 195 38 M 204 22 L 204 34 M 213 10 L 213 46 M 222 20 L 222 36 M 231 24 L 231 32" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}
