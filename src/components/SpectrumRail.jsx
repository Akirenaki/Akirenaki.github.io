// Section navigation for the About page, drawn as a spectrum. The marks sit at
// the true relative wavelengths of seven absorption features; the band's colour
// is the site's palette (false colour), not the colour of that light.
// O2 B comes from Earth's atmosphere, the others from the Sun.
import { useEffect, useState } from "react";

const LINES = [393.4, 430.8, 486.1, 517.5, 589.3, 656.3, 687.0];
const NAMES = ["Ca K", "G band", "Hβ", "Mg b", "Na D", "Hα", "O₂ B"];
const position = (nm) => ((nm - LINES[0]) / (LINES[LINES.length - 1] - LINES[0])) * 100;

export function SpectrumRail({ sections }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const mark = window.innerHeight * 0.35;
      let n = 0;
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= mark) n = i;
      });
      // The last sections may be too short to ever reach the mark.
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) n = sections.length - 1;
      setCurrent(n);
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections]);

  return (
    <nav
      aria-label="On this page"
      className="fixed right-6 top-1/2 z-10 hidden h-[min(30rem,65vh)] w-8 -translate-y-1/2 min-[1280px]:block"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-y-2 inset-x-0 rounded-sm"
        style={{
          background:
            "linear-gradient(var(--color-blue-deep), var(--color-blue) 30%, var(--color-blush) 60%, var(--color-accent) 80%, var(--color-accent-deep))",
        }}
      />
      <ul>
        {sections.map((s, i) => {
          const active = i === current;
          return (
            <li key={s.id} className="absolute inset-x-0" style={{ top: `${position(LINES[i])}%` }}>
              <span
                aria-hidden="true"
                className={`absolute -translate-y-1/2 bg-ink ${active ? "-inset-x-2 h-1" : "inset-x-0 h-0.5"}`}
              />
              <a
                href={`#${s.id}`}
                aria-current={active ? "location" : undefined}
                title={`${NAMES[i]}, ${Math.round(LINES[i])} nm (band in false colour)`}
                className={`absolute right-0 flex h-8 -translate-y-1/2 items-center justify-end whitespace-nowrap pr-12 text-sm hover:text-accent-deep ${
                  active ? "font-bold text-accent-deep" : "text-ink-soft"
                }`}
              >
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
