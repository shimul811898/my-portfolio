"use client";

import { useTheme } from "@/components/ThemeProvider";

/**
 * Subtle floating translucent water-caustic ambiance across all pages
 * so the background feels fluid and buoyant in both Dark and Light water modes.
 */
export default function WaterBackdrop() {
  const { theme } = useTheme();
  const dark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Top-right drifting water caustic */}
      <div
        className={`absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full blur-[120px] water-drift transition-colors duration-700 ${
          dark ? "bg-[#9cddfd]/10" : "bg-sky-300/20"
        }`}
      />

      {/* Mid-left floating liquid pool */}
      <div
        style={{ animationDelay: "-4s" }}
        className={`absolute top-1/3 -left-28 w-[380px] h-[380px] rounded-full blur-[130px] water-drift transition-colors duration-700 ${
          dark ? "bg-[#8fd9fc]/10" : "bg-cyan-300/15"
        }`}
      />

      {/* Bottom-center gentle rising water glow */}
      <div
        style={{ animationDelay: "-8s" }}
        className={`absolute -bottom-28 left-1/3 w-[440px] h-[440px] rounded-full blur-[140px] water-drift transition-colors duration-700 ${
          dark ? "bg-[#a9e0fc]/10" : "bg-sky-200/25"
        }`}
      />
    </div>
  );
}
