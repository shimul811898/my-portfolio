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
      className="relative w-full py-12 sm:py-16 overflow-hidden flex items-center justify-center bg-transparent transition-colors duration-500"
    >
      {/* Subtle bottom sky-blue ambient reflection */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 bottom-0 w-3/4 max-w-3xl h-16 blur-2xl pointer-events-none ${
          dark ? "bg-[#9cddfd]/15" : "bg-[#8fd9fc]/10"
        }`}
      />

      {/* Main horizontal beam container */}
      <div className="relative w-full max-w-5xl mx-auto px-6 flex items-center">
        {/* Soft wide glow behind the laser line */}
        <div
          className={`absolute inset-x-6 h-[3px] blur-[4px] bg-gradient-to-r from-transparent ${
            dark ? "via-[#9cddfd]/60" : "via-[#8fd9fc]/45"
          } to-transparent`}
        />

        {/* Crisp 1px core horizontal line */}
        <div
          className={`relative w-full h-px bg-gradient-to-r from-transparent ${
            dark ? "via-[#a9e0fc]/90" : "via-sky-500/65"
          } to-transparent`}
        >
          {/* Left small pin-point dot */}
          <span
            className={`absolute left-[22%] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full ${
              dark
                ? "bg-[#a9e0fc] shadow-[0_0_8px_2px_rgba(169,224,252,0.85)]"
                : "bg-sky-500 shadow-[0_0_6px_rgba(14,165,233,0.6)]"
            }`}
          />

          {/* Center glowing pulse node */}
          <span
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full animate-pulse ${
              dark
                ? "bg-[#a9e0fc] shadow-[0_0_18px_5px_rgba(156,221,253,0.9)]"
                : "bg-sky-500 shadow-[0_0_12px_3px_rgba(14,165,233,0.5)]"
            }`}
          />

          {/* Twin dark orb + faint ring positioned just below & right of center node */}
          <div className="absolute left-[51.5%] top-3 flex items-center -space-x-2 pointer-events-none">
            <div
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border ${
                dark
                  ? "bg-black/95 border-[#9cddfd]/40 shadow-[0_0_22px_rgba(156,221,253,0.45)]"
                  : "bg-white border-sky-300 shadow-[0_0_16px_rgba(56,189,248,0.25)]"
              }`}
            />
            <div
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border ${
                dark ? "border-[#9cddfd]/20 bg-black/25" : "border-sky-200/70"
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
