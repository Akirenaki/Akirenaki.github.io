import { useId, useRef, useState } from "react";

export function InfoTooltip({ children, content }) {
  const tooltipId = `tooltip-${useId().replaceAll(":", "")}`;
  const triggerRef = useRef(null);
  const tooltipRef = useRef(null);
  const [position, setPosition] = useState(null);

  function positionTooltip() {
    const trigger = triggerRef.current;
    const tooltip = tooltipRef.current;
    if (!trigger || !tooltip) return;

    const viewportWidth = document.documentElement.clientWidth;
    const maxWidth = Math.max(0, Math.min(352, viewportWidth - 40));
    const tooltipWidth = Math.min(tooltip.scrollWidth, maxWidth);
    const triggerRect = trigger.getBoundingClientRect();
    const tooltipHeight = tooltip.getBoundingClientRect().height;
    const left = Math.max(20, Math.min(triggerRect.left, viewportWidth - 20 - tooltipWidth));
    const above = triggerRect.top - tooltipHeight - 8;
    const top = above >= 8 ? above : triggerRect.bottom + 8;

    setPosition({ left, top, maxWidth });
  }

  return (
    <span className="info-tooltip" onMouseEnter={positionTooltip} onFocusCapture={positionTooltip}>
      <span ref={triggerRef} className="info-tooltip-trigger" tabIndex="0" aria-describedby={tooltipId}>
        {children}
      </span>
      <span
        ref={tooltipRef}
        id={tooltipId}
        className="info-tooltip-content"
        role="tooltip"
        style={position || undefined}
      >
        {content}
      </span>
    </span>
  );
}
