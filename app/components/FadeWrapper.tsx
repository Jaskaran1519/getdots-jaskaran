"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type FadeInOutProps = {
  children: React.ReactNode;
};

export default function FadeInOut({ children }: FadeInOutProps) {
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    // Fade in on mount
    gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 });

    return () => {
      // Fade out before unmount
      gsap.to(el, { autoAlpha: 0, duration: 0.5 });
    };
  }, []);

  return <div ref={elRef}>{children}</div>;
}
