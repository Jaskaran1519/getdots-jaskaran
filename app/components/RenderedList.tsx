"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import ItemRow, { Item as ItemType } from "./ItemRow";

type Props = {
  query: string; // ignored for demo
  isOpen: boolean;
};

export default function RenderedList({ query: _query, isOpen }: Props) {
  const [data, setData] = useState<ItemType[]>([]);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dataAndSkeletonListRef = useRef<HTMLDivElement>(null); // Ref for the div containing both real items and trailing skeletons

  // Animation hook
  useStaggerAnimation(
    dataAndSkeletonListRef,
    isOpen,
    loading,
    data.length
  );

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        setLoading(true);
        setData([]); // Clear data immediately to get the skeleton laoding everytime

        // artificial fetch delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const res = await fetch("/api/data", { cache: "no-store" });
        const json = (await res.json()) as ItemType[];
        if (cancelled) return;

        setData(json.slice(0, 6)); // Only show first 6 items for consistent height
      } catch (e) {
        if (!cancelled) setData([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    if (isOpen) {
      fetchData();
    } else {
      // Let the close animation in useStaggerAnimation play before clearing data
      // This preserves the DOM nodes long enough for a smooth fade-out + down stagger
      const timeout = setTimeout(() => setData([]), 400);
      setLoading(false); // Ensure loading is false when closed
      return () => clearTimeout(timeout);
    }

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const skeletonRow = (key: number) => (
    <div
      key={`sk-${key}`}
      data-skeleton-item
      className="h-14 px-6 py-8 flex items-center border-b border-gray-200 gap-3"
    >
      <div className="w-10 h-10 rounded-xl bg-neutral-200 animate-pulse" />
      <div className="flex-1">
        <div className="w-32 h-3 rounded bg-neutral-200 mb-2 animate-pulse" />
        <div className="w-24 h-2 rounded bg-neutral-200 animate-pulse" />
      </div>
      <div className="w-12 h-4 rounded-md bg-neutral-200 animate-pulse" />
    </div>
  );

  return (
    <div
      ref={containerRef}
      className="relative h-[450px] overflow-y-auto no-scrollbar bg-white"
    >
      {/* This div will hold the actual data items AND the trailing skeletons */}
      {/* Set its initial state using Tailwind to ensure it's hidden from the start */}
      <div ref={dataAndSkeletonListRef} className="relative z-10 invisible"> {/* Only `invisible` here; opacity will be managed by GSAP */}
        {/* Actual Data Items */}
        {data.map((item, i) => (
          <ItemRow key={item.name + i} item={item} />
        ))}
        {/* Trailing Skeletons (now within the same container) */}
        {Array.from({ length: 5 }).map((_, i) => skeletonRow(100 + i))}
      </div>

      {/* Loading Skeletons Overlay - this will be shown *only* when loading,
          and then completely hidden */}
      <div data-loading-skeleton-overlay className="absolute inset-0 pointer-events-none z-20">
        {Array.from({ length: 11 }).map((_, i) => skeletonRow(i))}
      </div>
    </div>
  );
}

// Animation hook
function useStaggerAnimation(
  dataAndSkeletonListRef: React.RefObject<HTMLDivElement | null>,
  isOpen: boolean,
  loading: boolean,
  itemCount: number // Number of actual data items
) {
  useLayoutEffect(() => {
    const listEl = dataAndSkeletonListRef.current;
    const loadingOverlayEl = listEl?.parentElement?.querySelector<HTMLElement>("[data-loading-skeleton-overlay]");

    if (!listEl || !loadingOverlayEl) return;

    const ctx = gsap.context(() => {
      const allSkeletonsInOverlay = gsap.utils.toArray<HTMLElement>(
        loadingOverlayEl.querySelectorAll("[data-skeleton-item]")
      );
      const dataItems = gsap.utils.toArray<HTMLElement>(
        listEl.querySelectorAll("[data-item]")
      );
      const trailingSkeletons = gsap.utils.toArray<HTMLElement>(
        listEl.querySelectorAll("[data-skeleton-item]")
      );

      gsap.killTweensOf([allSkeletonsInOverlay, dataItems, trailingSkeletons, loadingOverlayEl, listEl]);

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      if (isOpen) {
        if (loading) {
          // Hide data items and trailing skeletons first
          gsap.set(dataItems, { autoAlpha: 0, y: 0, visibility: "hidden" });
          gsap.set(trailingSkeletons, { autoAlpha: 0, y: 0, visibility: "hidden" });
          gsap.set(listEl, { visibility: "hidden" }); // Hide the parent as well

          // Show loading overlay
          gsap.set(loadingOverlayEl, { visibility: "visible", autoAlpha: 1, zIndex: 20 });
          // Animate in the loading skeletons
          tl.fromTo(
            allSkeletonsInOverlay,
            { autoAlpha: 0, y: 10 },
            { autoAlpha: 1, y: 0, stagger: 0.07, duration: 0.3 }
          );
        } else if (itemCount > 0) {
          // Data is ready and fetched
          // 1. Ensure data list parent is visible (but children still hidden) and skeletons overlay has appropriate z-index
          gsap.set(listEl, { visibility: "visible", zIndex: 10 });
          gsap.set(loadingOverlayEl, { zIndex: 20 }); // Ensure skeletons are on top during cross-fade

          // 2. Cross-fade: Animate out loading skeletons AND animate in data items simultaneously
          tl.to(allSkeletonsInOverlay, {
            autoAlpha: 0,
            y: -10, // Animate upwards out of view
            stagger: 0.05,
            duration: 0.2,
            onComplete: () => {
              // Once skeletons are out, truly hide the overlay container and reset z-index
              gsap.set(loadingOverlayEl, { visibility: "hidden", zIndex: 0 });
            }
          }, 0) // Start at the beginning of the timeline

          .fromTo(
            dataItems,
            { autoAlpha: 0, y: 10, visibility: "hidden" },
            {
              autoAlpha: 1,
              y: 0,
              visibility: "visible",
              stagger: 0.07,
              duration: 0.3
            },
            0.05 // Start data items slightly *after* skeletons begin to move out (for overlap)
          )
          .fromTo(
            trailingSkeletons,
            { autoAlpha: 0, y: 10, visibility: "hidden" },
            {
              autoAlpha: 1,
              y: 0,
              visibility: "visible",
              stagger: 0.05,
              duration: 0.2
            },
            0.1 // Start trailing skeletons slightly after data items
          );
        }
      } else {
        // Accordion is closing
        gsap.set(loadingOverlayEl, { visibility: "hidden", autoAlpha: 0, zIndex: 0 });

        // Animate out data items and trailing skeletons
        tl.to([dataItems, trailingSkeletons], {
          autoAlpha: 0,
          y: 10,
          stagger: 0.05,
          duration: 0.2,
          onComplete: () => {
            gsap.set([dataItems, trailingSkeletons], { visibility: "hidden" });
            gsap.set(listEl, { visibility: "hidden" }); // Hide parent container too
          }
        });
      }
    }, listEl);

    return () => ctx.revert();
  }, [dataAndSkeletonListRef, isOpen, loading, itemCount]);
}