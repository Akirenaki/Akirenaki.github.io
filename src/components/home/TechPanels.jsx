// Technologies orbiting a core, with the GitHub panel beside them. The GitHub
// figures are written at build time (scripts/fetch-github.mjs); with no file,
// there is no panel.
import { technicalStack } from "../../data/awards";

const snapshot = Object.values(
  import.meta.glob("../../data/generated/github.json", { eager: true, import: "default" })
)[0];

const LEVEL_WORDS = ["No", "Few", "Some", "Many", "Most"];

function Orbit() {
  const items = technicalStack.daily.flatMap((name) => name.split(" / "));
  return (
    // Focusable so keyboard users can stop the movement too.
    <ul className="orbit" tabIndex={0} aria-label="Most used technologies">
      {items.map((name, i) => (
        <li key={name} style={{ "--a": `${(i * 360) / items.length}deg` }}>
          {name}
        </li>
      ))}
    </ul>
  );
}

function GitHubPanel({ data }) {
  return (
    <div className="border border-blush bg-surface p-5">
      <p className="font-medium text-ink">
        GitHub:{" "}
        <a className="text-accent-deep hover:underline" href={`https://github.com/${data.user}`} target="_blank" rel="noreferrer">
          {data.user}
        </a>
      </p>
      <p className="text-sm text-ink-soft">
        {data.total} contributions, {data.first} to {data.last}
      </p>
      <div className="contrib" role="img" aria-label={`Contribution graph: ${data.total} contributions in the past year`}>
        {data.weeks.map((week, w) => (
          <span key={w} style={{ "--c": w, justifyContent: w === 0 ? "flex-end" : undefined }}>
            {week.map((level, d) => (
              <i key={d} data-level={level} title={`${LEVEL_WORDS[level]} contributions`} />
            ))}
          </span>
        ))}
      </div>
      {data.languages.length > 0 && (
        <p className="text-sm text-ink-soft">
          Most used: {data.languages.map((l) => `${l.name} ${l.percent}%`).join(", ")}
        </p>
      )}
    </div>
  );
}

export function TechPanels() {
  return (
    <div className={snapshot ? "tech-duo" : ""}>
      <Orbit />
      {snapshot && <GitHubPanel data={snapshot} />}
    </div>
  );
}
