import type { Settings } from "@/lib/types";
import { Digicam, Fig, SpotifyCodeSketch, Underline, Yarn } from "./Doodles";
import { MediaView, Placeholder } from "./Media";
import { RichText } from "./RichText";
import { at } from "./stage";

export function About({ settings }: { settings: Settings }) {
  const { playlist } = settings;
  return (
    <section className="section about" id="about">
      <div className="stage stage-grow">
        <figure className="abs polaroid" style={at(150, 170, 400, undefined, -3)}>
          <div className="polaroid-photo">
            {settings.aboutPhoto ? (
              <MediaView media={settings.aboutPhoto} alt="Gyalmu Sherpa" fill sizes="(max-width: 820px) 90vw, 30vw" />
            ) : (
              <Placeholder label="polaroid of gyalmu" />
            )}
          </div>
          <figcaption>{settings.aboutCaption}</figcaption>
          <span className="tape" />
        </figure>

        <div className="about-col">
          <h2 className="about-title">
            about me:
            <Underline className="about-underline" />
          </h2>
          <div className="about-bio">
            <RichText text={settings.bio} />
          </div>

          <div className="about-row">
            <dl className="facts">
              {settings.facts.map((f, i) => (
                <div key={i} className="fact">
                  <dt>{f.label.toUpperCase()}:</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>

            <a className="sticky" href={playlist.url || undefined} target="_blank" rel="noreferrer">
              <span className="sticky-title">{playlist.heading}</span>
              {playlist.code ? (
                <span className="sticky-code">
                  <MediaView media={playlist.code} alt="Spotify code" sizes="300px" />
                </span>
              ) : (
                <SpotifyCodeSketch className="sticky-code" />
              )}
              <ol className="songs">
                {playlist.songs.map((s, i) => (
                  <li key={i}>
                    {String(i + 1).padStart(2, "0")} {s.title}
                    {s.artist ? ` — ${s.artist}` : ""}
                  </li>
                ))}
              </ol>
              <span className="sticky-cta">scan me →</span>
            </a>
          </div>
        </div>

        <Digicam className="abs doodle boil" style={at(80, 690, 150, undefined, -8)} />
        <Yarn className="abs doodle boil" style={at(470, 680, 140, undefined, 6)} />
        <Fig className="abs doodle boil" style={at(1270, 100, 110, undefined, 12)} />
        <Fig className="abs doodle boil" style={at(1340, 190, 70, undefined, -18)} />
      </div>
    </section>
  );
}
