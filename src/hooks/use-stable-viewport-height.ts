import { useEffect, useState } from "react";

// iOS Safari draws page content behind its floating toolbar, so innerHeight
// is shorter than the visible screen. Measure the large viewport (100lvh)
// when supported, falling back to innerHeight.
function measure() {
  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;top:0;left:0;width:0;height:100lvh;visibility:hidden;pointer-events:none";
  document.body.appendChild(probe);
  const h = probe.offsetHeight;
  probe.remove();
  return Math.max(h || 0, window.innerHeight);
}

// Mobile browser toolbars resize the viewport during a scroll gesture.
// Keep page geometry unchanged until the width (including orientation) changes.
export function useStableViewportHeight() {
  const [height, setHeight] = useState(() => measure());
  useEffect(() => {
    let width = window.innerWidth;
    const resize = () => {
      const nextWidth = window.innerWidth;
      if (nextWidth < 640 && nextWidth === width) return;
      width = nextWidth;
      setHeight(measure());
    };
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  return height;
}
