"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const check = () => {
      const h = window.innerHeight || document.documentElement.clientHeight;
      const r = el.getBoundingClientRect();
      return r.top < h * 0.95 && r.bottom > 0;
    };

    if (check()) {
      el.classList.add("in-view");
      return;
    }

    const onScroll = () => {
      if (check()) {
        el.classList.add("in-view");
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        clearTimeout(safety);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const safety = window.setTimeout(() => {
      el.classList.add("in-view");
    }, 2500);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearTimeout(safety);
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
