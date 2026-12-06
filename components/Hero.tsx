import type { Settings } from "@/lib/types";
import { ArrowDown, CurlyArrow, Digicam, Fig, Headphones, Yarn } from "./Doodles";
import { MediaView, Placeholder } from "./Media";
import { at } from "./stage";

function Square({ n, style, children }: { n: number; style: React.CSSProperties; children: React.ReactNode }) {
  return (
    <div className="abs square" style={style}>
      <span className="num-badge">{n}</span>
      <div className="boil">{children}</div>
    </div>
  );
}

export function Hero({ settings }: { settings: Settings }) {
  return (
    <section className="section hero" id="top">
      <div className="stage">
        <nav className="abs hero-nav" style={at(56, 32, 1328)}>
          <a href="#top" className="logo">gyalmu sherpa</a>
          <div className="nav-links">
            <a href="#work">(work)</a>
            <a href="#about">(about)</a>
            <a href={`mailto:${settings.email}`} className="red">(say hello)</a>
          </div>
        </nav>

        <div className="abs hero-photo" style={at(450, 176, 540, 380)}>
          {settings.heroPhoto ? (
            <MediaView media={settings.heroPhoto} alt="Gyalmu Sherpa" fill priority sizes="(max-width: 820px) 100vw, 40vw" />
          ) : (
            <Placeholder label="photo of gyalmu" />
          )}
        </div>

        <Square n={1} style={at(296, 130, 236, 236)}>
          <Fig style={{ width: "72%" }} />
        </Square>
        <Square n={2} style={at(140, 506, 224, 200, -4)}>
          <Digicam style={{ width: "78%", marginTop: "8%" }} />
        </Square>
        <Square n={3} style={at(1100, 150, 196, 216, 5)}>
          <Headphones style={{ width: "76%", marginTop: "10%" }} />
        </Square>
        <Square n={4} style={at(958, 452, 224, 224, -3)}>
          <Yarn style={{ width: "75%", marginTop: "5%" }} />
        </Square>

        <div className="abs pen-note hero-note" style={at(820, 112, undefined, undefined, -6)}>
          <CurlyArrow className="pen-arrow" />
          <span>that&apos;s me!</span>
        </div>

        <div className="abs hero-headline" style={at(370, 600, 700)}>
          <h1>
            {settings.heroLine1}
            <br />
            {settings.heroLine2}
          </h1>
          <p className="type">{settings.heroSub}</p>
        </div>

        <a href="#work" className="abs hero-scroll" style={at(0, 808, 1440)}>
          <span>scroll down for the CDs</span>
          <ArrowDown className="scroll-arrow" />
        </a>
      </div>
    </section>
  );
}
