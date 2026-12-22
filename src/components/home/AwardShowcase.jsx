// One certificate in front, two behind, moving on every four seconds. Rotation
// stops on hover, on keyboard focus, with the button, and under reduced motion.
import { useEffect, useState } from "react";
import { PlaceholderImage } from "../PlaceholderMedia";
import { ContentGate } from "../ContentGate";

const INTERVAL_MS = 4000;
const fullSize = (src) => src?.replace(/(\.\w+)$/, "-full$1");

export function AwardShowcase({ awards }) {
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState({ hover: false, focus: false });
  const [motionOk, setMotionOk] = useState(false);
  const running = motionOk && !paused && !held.hover && !held.focus && awards.length > 1;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionOk(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setFront((f) => (f + 1) % awards.length), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [running, awards.length, front]);

  const hold = (key, value) => setHeld((h) => ({ ...h, [key]: value }));

  return (
    <div>
      {motionOk && awards.length > 1 && (
        <p className="mb-4 flex justify-center">
          <button type="button" className="home-pill" onClick={() => setPaused((p) => !p)}>
            {paused ? "Play rotation" : "Pause rotation"}
          </button>
        </p>
      )}
      <ul
        className="award-stage"
        onPointerEnter={() => hold("hover", true)}
        onPointerLeave={() => hold("hover", false)}
        onFocus={() => hold("focus", true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && hold("focus", false)}
      >
        {awards.map((award, i) => {
          const place = (i - front + awards.length) % awards.length;
          return (
            <li key={award.title} className="award-slot" data-place={Math.min(place, 3)}>
              <ContentGate item={award} title={award.title}>
                <button
                  type="button"
                  className="award-card"
                  aria-current={place === 0 || undefined}
                  onClick={() => setFront(i)}
                >
                  <PlaceholderImage
                    src={fullSize(award.image)}
                    alt={`${award.title} certificate`}
                    aspect="auto"
                    className="award-image"
                  />
                  <span className="award-caption">
                    <strong>{award.title}</strong>
                    <span>{award.date}</span>
                  </span>
                </button>
              </ContentGate>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
