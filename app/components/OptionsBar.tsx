"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { OPTION_CONFIG } from "../config/optionsConfig";
import { useAppDispatch, useAppSelector } from "../redux/hook";
import { toggleOption, OptionKey } from "../redux/slices/options";
import Collapsible from "./Collapsible";
import { Settings } from "lucide-react";
import gsap from "gsap";

const ALL_KEYS: OptionKey[] = ["All", "Files", "People", "Chats", "Lists"];
const TOGGLABLE: OptionKey[] = ["Files", "People", "Chats", "Lists"];

export default function OptionsBar() {
  const enabled = useAppSelector((s) => s.options.enabled);
  const dispatch = useAppDispatch();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selected, setSelected] = useState<OptionKey>("All");

  // container and underline refs
  const rowRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const pills = enabled; // render only enabled options, All is always included

  // Ensure selected is always one of the enabled pills; if it was toggled off, fallback to 'All'
  useEffect(() => {
    if (!pills.includes(selected)) setSelected("All");
  }, [pills, selected]);

  const updateUnderline = (animate = true) => {
    const container = rowRef.current;
    const underline = underlineRef.current;
    const el = buttonRefs.current[selected];
    if (!container || !underline || !el) return;
    const targetLeft = el.offsetLeft - container.scrollLeft;
    const targetWidth = el.offsetWidth;
    if (animate) {
      gsap.to(underline, { left: targetLeft, width: targetWidth, duration: 0.25, ease: "power2.out" });
    } else {
      gsap.set(underline, { left: targetLeft, width: targetWidth });
    }
  };

  useLayoutEffect(() => {
    updateUnderline(false);
    // update on scroll to keep alignment when user scrolls horizontally
    const container = rowRef.current;
    if (!container) return;
    const onScroll = () => updateUnderline(false);
    container.addEventListener("scroll", onScroll, { passive: true });
    const onResize = () => updateUnderline(false);
    window.addEventListener("resize", onResize);
    return () => {
      container.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    updateUnderline(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, enabled]);

  const isActive = (k: OptionKey) => selected === k;

  return (
    <div className="px-6">
      <div className="flex items-center py-2">
        {/* Scrollable pills */}
        <div
          ref={rowRef}
          className="relative flex items-center gap-2 overflow-x-auto no-scrollbar flex-1"
        >
          {/* moving underline */}
          <div
            ref={underlineRef}
            className="absolute bottom-0 h-0.5 bg-neutral-900 rounded-full"
            style={{ left: 0, width: 0 }}
          />

          {pills.map((k) => {
            const { label, icon: Icon } = OPTION_CONFIG[k];
            return (
              <button
                key={k}
                ref={(el: any) => (buttonRefs.current[k] = el)}
                onClick={() => setSelected(k)}
                className={`shrink-0 px-3 py-1.5 text-sm md:text-md rounded-xl font-semibold transition-colors ${isActive(k) ? "text-neutral-900" : "text-neutral-400"
                  }`}
              >
                <Icon className="inline-block w-4 h-4 mr-1" />
                {label}
              </button>
            );
          })}
        </div>

        {/* Fixed settings button (outside scroll) */}
        <button
          type="button"
          onClick={() => setSettingsOpen((o) => !o)}
          className="shrink-0 ml-2 text-neutral-500 hover:text-neutral-700 p-2 rounded-lg hover:bg-neutral-50"
          aria-label="Options settings"
          title="Options settings"
        >
          <Settings className={`transition-transform duration-200 ${settingsOpen ? "rotate-90" : "rotate-0"}`} />
        </button>
      </div>

      {/* Settings panel */}
      <div className="relative">
        <div className="absolute right-2 z-20">
          <Collapsible isOpen={settingsOpen}>
            <div className="mt-1 w-56 rounded-xl bg-white ring-1 ring-black/10 shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-2">
              {Object.entries(OPTION_CONFIG).map(
                ([key, { label, icon: Icon, togglable }]) => {
                  const k = key as OptionKey;
                  const active = enabled.includes(k);

                  return (
                    <div
                      key={k}
                      className={`flex items-center justify-between px-2 py-2 rounded-lg ${!togglable ? "opacity-50" : ""
                        }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-neutral-500" />
                        <span className="text-sm text-neutral-800">{label}</span>
                      </div>
                      <button
                        disabled={!togglable}
                        onClick={() => dispatch(toggleOption(k))}
                        className={`w-10 h-6 rounded-full relative transition-colors ${active ? "bg-neutral-900" : "bg-neutral-200"
                          } disabled:opacity-50`}
                      >
                        <span
                          className={`absolute top-0.5 left-0.5 h-5 w-5 bg-white rounded-full shadow transition-transform ${active ? "translate-x-4" : ""
                            }`}
                        />
                      </button>
                    </div>
                  );
                }
              )}
            </div>
          </Collapsible>
        </div>
      </div>
    </div>

  );
}
