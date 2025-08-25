"use client";

import { useEffect, useRef, useState } from "react";

type WhenVisibleProps = {
  children: React.ReactNode;
  /** Start loading a bit before entering the viewport (e.g., "200px") */
  rootMargin?: string;
  /** If true, once visible it stays mounted */
  once?: boolean;
  /** Reserve height to avoid layout shift (e.g., 600 or "50vh") */
  minHeight?: number | string;
  className?: string;
};

export default function WhenVisible({
  children,
  rootMargin = "200px",
  once = true,
  minHeight = 0,
  className,
}: WhenVisibleProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { root: null, rootMargin, threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin, once]);

  const styleMinHeight =
    typeof minHeight === "number" ? `${minHeight}px` : (minHeight || undefined);

  return (
    <div ref={ref} className={className} style={{ minHeight: styleMinHeight }}>
      {visible ? children : null}
    </div>
  );
}
