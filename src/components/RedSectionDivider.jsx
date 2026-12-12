"use client";

import { useTheme } from "@/components/ThemeProvider";

/**
 * Minimal red-and-black glowing laser divider placed after the About Me section.
 */
export default function RedSectionDivider() {
  const { theme } = useTheme();
  const dark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      className={`relative w-full py-12 sm:py-16 overflow-hidden flex items-center justify-center transition-colors duration-500 ${
        dark
          ? "bg-gradient-to-b from-[#0a0103] via-[#100205] to-[#1b0407]"
          : "bg-gradient-to-b from-slate-50 via-white to-slate-100"
      }`}
    >
      {/* Subtle bottom crimson ambient reflection */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 bottom-0 w-3/4 max-w-3xl h-16 blur-2xl pointer-events-none ${
          dark ? "bg-red-900/20" : "bg-red-500/5"
        }`}
      />

      {/* Main horizontal beam container */}
      <div className="relative w-full max-w-5xl mx-auto px-6 flex items-center">
        {/* Soft wide glow behind the laser line */}
        <div
          className={`absolute inset-x-6 h-[3px] blur-[4px] bg-gradient-to-r from-transparent ${
            dark ? "via-red-600/60" : "via-red-500/35"
          } to-transparent`}
        />

        {/* Crisp 1px core horizontal line */}
        <div
          className={`relative w-full h-px bg-gradient-to-r from-transparent ${
            dark ? "via-red-500/90" : "via-red-500/65"
          } to-transparent`}
        >
          {/* Left small pin-point dot */}
          <span
            className={`absolute left-[22%] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full ${
              dark
                ? "bg-red-400 shadow-[0_0_8px_2px_rgba(248,113,113,0.85)]"
                : "bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.6)]"
            }`}
          />

          {/* Center glowing pulse node */}
          <span
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full animate-pulse ${
              dark
                ? "bg-red-400 shadow-[0_0_18px_5px_rgba(239,68,68,0.9)]"
                : "bg-red-500 shadow-[0_0_12px_3px_rgba(239,68,68,0.5)]"
            }`}
          />

          {/* Twin dark orb + faint ring positioned just below & right of center node */}
          <div className="absolute left-[51.5%] top-3 flex items-center -space-x-2 pointer-events-none">
            <div
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border ${
                dark
                  ? "bg-black/95 border-red-500/35 shadow-[0_0_22px_rgba(220,38,38,0.45)]"
                  : "bg-white border-red-300 shadow-[0_0_16px_rgba(239,68,68,0.2)]"
              }`}
            />
            <div
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border ${
                dark ? "border-red-500/15 bg-black/20" : "border-red-200/60"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
