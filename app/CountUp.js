"use client";

import { useEffect, useRef, useState } from "react";

export default function CountUp({ target, decimals = 0 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const dur = 1200;
          let startTime = null;
          function step(ts) {
            if (!startTime) startTime = ts;
            const p = Math.min((ts - startTime) / dur, 1);
            setValue(Number((target * p).toFixed(decimals)));
            if (p < 1) requestAnimationFrame(step);
            else setValue(Number(target.toFixed(decimals)));
          }
          requestAnimationFrame(step);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, decimals]);

  return (
    <span ref={ref} className="count-num">
      {value.toFixed(decimals)}
    </span>
  );
}
