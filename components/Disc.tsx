import type { Project } from "@/lib/types";
import { MediaView } from "./Media";

/**
 * A CD. Fills its parent's width (square). Text sizes use container units, so it
 * reads the same at any size. `spinning` turns the face slowly; the sheen stays still
 * like light on a real disc.
 */
export function Disc({
  project,
  spinning = false,
  showLine = true,
  sizes = "460px",
  tilt = 0,
}: {
  project: Pick<Project, "discLabel" | "discColor" | "discTextColor" | "discArt" | "category" | "year" | "title">;
  spinning?: boolean;
  showLine?: boolean;
  sizes?: string;
  tilt?: number;
}) {
  const art = project.discArt;
  return (
    <div className="disc" style={{ "--disc-bg": project.discColor, "--disc-ink": project.discTextColor } as React.CSSProperties}>
      <div className={`disc-face ${spinning ? "is-spinning" : ""}`}>
        {art ? (
          <MediaView media={art} alt="" fill sizes={sizes} />
        ) : (
          <>
            <span className="disc-label" style={{ transform: `rotate(${tilt}deg)` }}>
              {project.discLabel || project.title}
            </span>
            {showLine && (project.category || project.year) && (
              <span className="disc-line">
                {[project.category, project.year].filter(Boolean).join(" — ")}
              </span>
            )}
          </>
        )}
        <span className="disc-hub">
          <span className="disc-hole" />
        </span>
      </div>
      <span className="disc-sheen" />
    </div>
  );
}
