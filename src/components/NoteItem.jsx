import { useRef, useState } from "react";

export function NoteItem({ note }) {
  const [expanded, setExpanded] = useState(false);
  const titleRef = useRef(null);
  const contentId = `note-body-${note.id}`;
  return (
    <article className="border-b border-blush py-6">
      <time dateTime={note.date} className="text-xs text-ink-soft">{note.dateLabel}</time>
      <h3 ref={titleRef} className="mt-1 font-display text-2xl font-medium text-ink">{note.title}</h3>
      <div id={contentId} className={`essay-prose mt-3 overflow-hidden ${note.long && !expanded ? "max-h-48 [mask-image:linear-gradient(to_bottom,black_65%,transparent)]" : ""}`} dangerouslySetInnerHTML={{ __html: note.html }} />
      {note.long && <button type="button" aria-expanded={expanded} aria-controls={contentId} onClick={() => { if (expanded && titleRef.current?.getBoundingClientRect().top < 0) titleRef.current.scrollIntoView({ block: "start" }); setExpanded((v) => !v); }} className="mt-2 text-sm text-accent-deep hover:underline">Read {expanded ? "less" : "more"}</button>}
    </article>
  );
}
