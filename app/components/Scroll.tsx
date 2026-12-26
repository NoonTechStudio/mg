"use client";

import { useEffect, useRef } from "react";

/**
 * Writes scroll progress (0 to 1) into the CSS variable --p on its element, so children
 * animate with plain CSS. "pin" runs while a tall wrapper holds a sticky child in view,
 * "through" runs from entering the bottom of the screen to leaving the top.
 * With reduced motion --p is never set and children use their finished state.
 */
export default function Scroll({
  mode = "through",
  as: Tag = "div",
  className,
  children,
}: {
  mode?: "pin" | "through";
  as?: "div" | "li" | "section";
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = mode === "pin" ? -top / Math.max(1, height - vh) : (vh - top) / (vh + height);
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const request = () => {
      frame ||= requestAnimationFrame(update);
    };
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          addEventListener("scroll", request, { passive: true });
          addEventListener("resize", request);
        } else {
          removeEventListener("scroll", request);
          removeEventListener("resize", request);
        }
        request();
      },
      { rootMargin: "20% 0px" },
    );
    near.observe(el);
    return () => {
      near.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
    };
  }, [mode]);

  return (
    <Tag ref={ref as React.RefObject<never>} className={className}>
      {children}
    </Tag>
  );
}
