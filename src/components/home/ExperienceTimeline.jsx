// Each role as a bar on a shared year axis. Dates come from `dateRange`. The
// page is prerendered with the build date and updated to today's in the browser.
import { useEffect, useState } from "react";
import { PlaceholderImage } from "../PlaceholderMedia";
import { ContentGate } from "../ContentGate";
import { timeline } from "../../lib/homepage";

const buildDate = new Date(typeof __BUILD_DATE__ !== "undefined" ? __BUILD_DATE__ : Date.now());

export function ExperienceTimeline({ roles }) {
  const [now, setNow] = useState(buildDate);
  useEffect(() => setNow(new Date()), []);
  const { years, bars } = timeline(roles, now);

  return (
    <div style={{ "--years": years.length }}>
      <div className="time-axis" aria-hidden="true">
        {years.map((year) => (
          <span key={year}>{year}</span>
        ))}
      </div>
      <ol className="flex flex-col gap-7">
        {roles.map((role, i) => (
          <li key={role.title}>
            <ContentGate item={role} title={role.title}>
              <div className="flex items-center gap-4">
                {role.image && (
                  <PlaceholderImage
                    src={role.image}
                    alt=""
                    aspect="1/1"
                    className="!w-13 shrink-0 border border-blush bg-surface !object-contain"
                  />
                )}
                <div className="min-w-0">
                  <h3 className="font-medium text-ink">{role.CVTitle ?? role.title}</h3>
                  <p className="text-sm text-ink-soft">{role.CVGroupTitle ?? role.org}</p>
                  <p className="text-sm text-ink-soft">{role.dateRange}</p>
                </div>
              </div>
            </ContentGate>
            <div className="time-track" aria-hidden="true">
              <span style={{ left: `${bars[i].left * 100}%`, width: `${bars[i].width * 100}%` }} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
