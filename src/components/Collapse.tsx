import { useEffect, useRef, useState, type ReactNode } from "react";

/** How long the open/close animation runs. Keep in sync with the scroll delay. */
export const COLLAPSE_MS = 600;

const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

interface CollapseProps {
  open: boolean;
  children: ReactNode;
}

/**
 * Opens and closes its content with a measured height, so the motion eases in
 * and out both ways instead of snapping between hidden and visible.
 */
const Collapse = ({ open, children }: CollapseProps) => {
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    const measure = () => setHeight(el.scrollHeight);
    measure();

    // The content grows when images load or the card changes width, so keep the
    // measured height in sync instead of re-measuring on every frame.
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="overflow-hidden"
      style={{
        height: open ? height : 0,
        transition: `height ${COLLAPSE_MS}ms ${EASE}`,
      }}
    >
      <div
        ref={innerRef}
        className="transition-opacity"
        style={{
          opacity: open ? 1 : 0,
          transitionDuration: `${Math.round(COLLAPSE_MS * 0.7)}ms`,
          transitionTimingFunction: EASE,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default Collapse;
