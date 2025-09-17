"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type CollapsibleProps = {
  isOpen: boolean;
  duration?: number; // in seconds
  className?: string;
  children: React.ReactNode;
};

export default function Collapsible({
  isOpen,
  duration = 1, // slower than 0.3
  className,
  children,
}: CollapsibleProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    if (isOpen) {
      gsap.to(ref.current, {
        height: "auto",
        duration,
        ease: "power3.out", // slow → fast → smooth end
      });
    } else {
      gsap.to(ref.current, {
        height: 0,
        duration,
        ease: "power3.inOut", // gentle collapse
      });
    }
  }, [isOpen, duration]);

  return (
    <div
      ref={ref}
      style={{
        overflow: "hidden",
        height: 0, // start collapsed
      }}
      className={className}
    >
      <div>{children}</div>
    </div>
  );
}
