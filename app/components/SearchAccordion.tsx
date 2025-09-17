"use client";

import React, { useEffect, useRef, useState } from "react";
import Collapsible from "../components/Collapsible";
import { useAppDispatch, useAppSelector } from "../redux/hook";
import { closeAccordian, openAccordian, toggleAccordian } from "../redux/slices/accordian";
import OptionsBar from "./OptionsBar";
import RenderedList from "./RenderedList";
import { Search, X } from "lucide-react";
import useDebouncedValue from "../hooks/useDebouncedValue";

export default function SearchAccordion() {
  const isOpen = useAppSelector((s) => s.accordian);
  const dispatch = useAppDispatch();
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 1000);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (val.trim().length > 0) dispatch(openAccordian());
    else dispatch(closeAccordian());
  };

  const handleClear = () => {
    setQuery("");
    dispatch(closeAccordian());
    // focus back to input for quick typing again
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  // debouncedQuery is derived; no local effect needed

  return (
    <div className="w-full max-w-xl z-10">
      <div className="bg-white rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.06)] ring-1 ring-black/5">
        {/* Header / Search Row */}
        <div className="flex items-center gap-3 p-6">
          <div className="text-neutral-400">
            <Search />
          </div>
          <input
            ref={inputRef}
            value={query}
            onChange={handleChange}
            placeholder="Searching is easier"
            className="flex-1 outline-none text-md md:text-lg lg:text-xl xl:text-2xl text-black placeholder:text-neutral-400 bg-transparent"
          />
          <div className="relative w-28 h-8">
            {/* Clear button (visible when open and has text) */}
            <button
              type="button"
              onClick={handleClear}
              className={`absolute right-0 top-1/2 -translate-y-1/2 text-sm px-2 py-1 transition-opacity duration-150 ${isOpen && query.length > 0
                  ? "opacity-100 text-blue-600 hover:text-blue-700 hover:underline"
                  : "opacity-0 pointer-events-none"
                }`}
              aria-label="Clear search"
            >
              Clear
            </button>

            {/* Quick access button (visible when closed) */}
            <button
              type="button"
              onClick={() => dispatch(toggleAccordian())}
              className={`absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-2 text-sm px-2 py-1 rounded-xl ring-1 ring-black/10 bg-white whitespace-nowrap transition-opacity duration-150 ${isOpen
                  ? "opacity-0 pointer-events-none"
                  : "opacity-100 text-neutral-500 hover:bg-neutral-50"
                }`}
              aria-label="Quick access / Settings"
              title="Quick access / Settings"
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md ring-1 ring-black/10 text-xs font-medium">S</span>
              quick access
            </button>

            {/* Close button (visible when open and query is empty) */}
            {isOpen && query.length === 0 && (
              <button
                type="button"
                onClick={() => dispatch(closeAccordian())}
                className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-1 text-sm px-2 py-1 rounded-xl ring-1 ring-black/10 bg-white text-neutral-600 hover:bg-neutral-50 transition"
                aria-label="Close search"
                title="Close"
              >
                <X className="w-4 h-4" />
                Close
              </button>
            )}

          </div>
        </div>
        {/* Collapsible Content */}
        <Collapsible isOpen={isOpen} className="will-change-[height]">
          {/* Options Bar inside accordion */}
          <OptionsBar />
          {/* Results list area */}
          <RenderedList query={debouncedQuery} isOpen={isOpen} />
        </Collapsible>
      </div>
    </div>
  );
}
