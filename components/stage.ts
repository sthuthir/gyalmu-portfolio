/**
 * Desktop sections are laid out on the same 1440 × 900 canvas as the Paper frames.
 * `--u` (set in globals.css) is one design pixel, so positions match the designs at any screen size.
 */
export function at(x: number, y: number, w?: number, h?: number, rotate = 0): React.CSSProperties {
  const s: Record<string, string | number> = { "--x": x, "--y": y, "--r": `${rotate}deg` };
  if (w !== undefined) s["--w"] = w;
  if (h !== undefined) s["--h"] = h;
  return s as React.CSSProperties;
}
