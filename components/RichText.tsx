import { Fragment } from "react";

/** *word* → italic, ~word~ → red pen. A blank line starts a new paragraph. */
export function RichText({ text, className }: { text: string; className?: string }) {
  const paragraphs = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return (
    <>
      {paragraphs.map((p, i) => (
        <p key={i} className={className}>
          {p.split(/(\*[^*]+\*|~[^~]+~)/g).map((part, j) => {
            if (/^\*[^*]+\*$/.test(part)) return <em key={j}>{part.slice(1, -1)}</em>;
            if (/^~[^~]+~$/.test(part)) return <span key={j} className="red">{part.slice(1, -1)}</span>;
            return <Fragment key={j}>{part}</Fragment>;
          })}
        </p>
      ))}
    </>
  );
}
