import Image from "next/image";
import type { Media } from "@/lib/types";

/** Grey "[ label ]" box used wherever a real image hasn't been uploaded yet. */
export function Placeholder({ label, className, style }: { label: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`placeholder ${className ?? ""}`} style={style}>
      <span>[ {label} ]</span>
    </div>
  );
}

const noOptimize = (url: string) => /\.(svg|gif)(\?|$)/i.test(url);

/**
 * Renders an uploaded image or video.
 * fill: covers its (positioned) parent. Otherwise it keeps its own aspect ratio at 100% width.
 */
export function MediaView({
  media,
  alt,
  sizes = "100vw",
  fill = false,
  priority = false,
  className,
}: {
  media: Media;
  alt: string;
  sizes?: string;
  fill?: boolean;
  priority?: boolean;
  className?: string;
}) {
  if (media.type === "video") {
    return (
      <video
        className={className}
        src={media.url}
        autoPlay
        muted
        loop
        playsInline
        style={fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } : { width: "100%", height: "auto", display: "block" }}
      />
    );
  }
  if (fill) {
    return (
      <Image
        className={className}
        src={media.url}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={noOptimize(media.url)}
        style={{ objectFit: "cover" }}
      />
    );
  }
  return (
    <Image
      className={className}
      src={media.url}
      alt={alt}
      width={media.width || 1600}
      height={media.height || 1200}
      sizes={sizes}
      priority={priority}
      unoptimized={noOptimize(media.url)}
      style={{ width: "100%", height: "auto", display: "block" }}
    />
  );
}
