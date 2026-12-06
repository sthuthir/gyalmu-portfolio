"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/types";
import { Disc } from "./Disc";
import { ArrowLeft, ArrowRight, SpinScribbles } from "./Doodles";
import { at } from "./stage";

type CdProject = Pick<
  Project,
  "id" | "slug" | "title" | "discLabel" | "discColor" | "discTextColor" | "discArt" | "category" | "year"
>;

// Slot positions by distance from the centre disc: [centre x, centre y, size, tilt].
// Desktop values are design pixels on the 1440 × 900 Paper frame; mobile values are vw.
const DESKTOP: Record<number, [number, number, number, number]> = {
  [-3]: [-260, 810, 240, -10],
  [-2]: [30, 700, 280, -8],
  [-1]: [335, 595, 330, -5],
  0: [720, 440, 460, 0],
  1: [1115, 345, 330, 5],
  2: [1410, 290, 280, 8],
  3: [1720, 220, 240, 10],
};
const MOBILE: Record<number, [number, number, number, number]> = {
  [-3]: [-90, 100, 26, -8],
  [-2]: [-48, 88, 30, -8],
  [-1]: [-6, 74, 40, -5],
  0: [50, 52, 72, 0],
  1: [106, 32, 40, 5],
  2: [148, 18, 30, 8],
  3: [190, 6, 26, 8],
};

const pad = (n: number) => String(n).padStart(2, "0");

export function CdCarousel({ projects }: { projects: CdProject[] }) {
  const [active, setActive] = useState(Math.min(2, Math.max(0, projects.length - 1)));
  const drag = useRef<{ x: number } | null>(null);
  const suppressClick = useRef(false);
  const lastWheel = useRef(0);

  const go = useCallback(
    (step: number) => setActive((a) => Math.max(0, Math.min(projects.length - 1, a + step))),
    [projects.length],
  );

  useEffect(() => {
    const up = (e: PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.x;
      drag.current = null;
      if (Math.abs(dx) > 40) {
        suppressClick.current = true;
        go(dx < 0 ? Math.max(1, Math.round(-dx / 240)) : -Math.max(1, Math.round(dx / 240)));
        setTimeout(() => (suppressClick.current = false), 50);
      }
    };
    const cancel = () => (drag.current = null);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    return () => {
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
    };
  }, [go]);

  if (!projects.length) {
    return (
      <div className="cd-empty">
        <p>the first CD is still being pressed. check back soon!</p>
      </div>
    );
  }

  const current = projects[active];
  const years = projects.map((p) => parseInt(p.year, 10)).filter((y) => !Number.isNaN(y));
  const since = years.length ? Math.min(...years) : null;

  return (
    <div
      className="stage cd-stage"
      role="region"
      aria-roledescription="carousel"
      aria-label="Projects"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        drag.current = { x: e.clientX };
      }}
      onWheel={(e) => {
        if (Math.abs(e.deltaX) < 25 || Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
        const now = Date.now();
        if (now - lastWheel.current < 450) return;
        lastWheel.current = now;
        go(e.deltaX > 0 ? 1 : -1);
      }}
    >
      <header className="abs work-header" style={at(56, 48, 1328)}>
        <div className="work-title-wrap">
          <h2 className="work-title">my work</h2>
          <span className="pen-note work-pick">(pick a CD, any CD)</span>
        </div>
        <span className="type work-range">selected work{since ? `, ${since} — now` : ""}</span>
      </header>

      <div className="cd-track">
        <SpinScribbles key={active} className="scribbles" />
        {projects.map((p, i) => {
          const offset = Math.max(-3, Math.min(3, i - active));
          const [x, y, s, r] = DESKTOP[offset];
          const [mx, my, ms, mr] = MOBILE[offset];
          const isCenter = offset === 0;
          return (
            <Link
              key={p.id}
              href={`/work/${p.slug}`}
              draggable={false}
              className={`cd ${isCenter ? "is-center" : ""} ${Math.abs(i - active) > 2 ? "is-hidden" : ""}`}
              aria-label={isCenter ? `Open ${p.title}` : `Show ${p.title}`}
              aria-current={isCenter ? "true" : undefined}
              tabIndex={Math.abs(i - active) > 2 ? -1 : 0}
              style={
                {
                  "--cx": x, "--cy": y, "--sz": s, "--rot": `${r}deg`,
                  "--mcx": mx, "--mcy": my, "--msz": ms, "--mrot": `${mr}deg`,
                  zIndex: 10 - 2 * Math.abs(i - active),
                } as React.CSSProperties
              }
              onClick={(e) => {
                if (suppressClick.current || !isCenter) {
                  e.preventDefault();
                  if (!suppressClick.current) setActive(i);
                }
              }}
            >
              <Disc project={p} spinning={isCenter} sizes="(max-width: 820px) 72vw, 460px" tilt={((i % 3) - 1) * 3} />
            </Link>
          );
        })}
        <span className="abs pen-note cd-hint" style={at(980, 610, undefined, undefined, -5)}>
          spinning slowly...
          <br />
          click to open!
        </span>
      </div>

      <div className="abs work-bar" style={at(56, 800, 1328)}>
        <div className="drag-hint">
          <button type="button" onClick={() => go(-1)} disabled={active === 0} aria-label="Previous project">
            <ArrowLeft className="bar-arrow" />
          </button>
          <span>drag to spin through</span>
          <button type="button" onClick={() => go(1)} disabled={active === projects.length - 1} aria-label="Next project">
            <ArrowRight className="bar-arrow" />
          </button>
        </div>
        <span className="type now-spinning" aria-live="polite">
          now spinning: {current.title}
        </span>
        <span className="counter">
          {pad(active + 1)} <span className="red">/</span> {pad(projects.length)}
        </span>
      </div>
    </div>
  );
}
