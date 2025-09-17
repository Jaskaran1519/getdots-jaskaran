"use client";

import { useCallback, useRef, useState } from "react";

export type Item = {
  name: string;
  image: string;
  niche: string;
  status: string;
  tag: string;
  link: string;
};

type ItemRowProps = {
  item: Item;
};

export default function ItemRow({ item }: ItemRowProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(item.link);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      // Best-effort: ignore
    }
  }, [item.link]);

  const handleOpen = useCallback(() => {
    window.open(item.link, "_blank", "noopener,noreferrer");
  }, [item.link]);

  return (
    <div
      data-item
      className="group h-14 px-6 py-8 relative flex items-center border-b border-gray-200 gap-3 cursor-pointer hover:bg-neutral-50 duration-200 invisible opacity-0"
    >
      <img
        src={item.image}
        alt={item.name}
        className="w-10 h-10 rounded-xl object-cover"
      />

      {/* Middle content: name + tag inline, with truncation only on name */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <p className="truncate font-medium text-neutral-800 font-semibold">
            {item.name}
          </p>
          {item.tag && (
            <span className="shrink-0 text-xs px-2 py-1 rounded-md bg-neutral-200 text-neutral-600 whitespace-nowrap">
              {item.tag}
            </span>
          )}
        </div>
        <p className="text-xs text-neutral-500 py-1 truncate">
          {item.niche} • {item.status}
        </p>
      </div>

      {/* Actions: hidden until hover, but space is preserved to avoid layout shift */}
      <div className="flex items-center gap-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity">
        <button
          aria-label="Copy link"
          onClick={handleCopy}
          className="relative inline-flex items-center justify-center w-8 h-8 rounded-full border border-neutral-200 bg-white hover:bg-neutral-100 active:scale-[0.98] transition"
        >
          {/* Link icon */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-neutral-700"
          >
            <path d="M10 13a5 5 0 0 1 7.07 0l1.17 1.17a5 5 0 0 1-7.07 7.07l-1.17-1.17" />
            <path d="M14 11a5 5 0 0 1-7.07 0L5.76 9.83a5 5 0 0 1 7.07-7.07l1.17 1.17" />
          </svg>

          {copied && (
            <div className="absolute -top-2 right-0 -translate-y-full bg-neutral-900 text-white text-xs rounded px-2 py-1 shadow whitespace-nowrap flex items-center gap-1 z-50 ">
              {/* Check icon */}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Link copied!</span>
            </div>
          )}
        </button>

        <button
          aria-label="Open in new tab"
          onClick={handleOpen}
          className="inline-flex items-center gap-1 text-sm text-neutral-600 hover:text-neutral-800 transition"
        >
          {/* External link icon */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <path d="M15 3h6v6" />
            <path d="M10 14L21 3" />
          </svg>
          <span>New Tab</span>
        </button>
      </div>
    </div>
  );
}
