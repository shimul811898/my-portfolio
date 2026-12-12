"use client";

import { useState, useSyncExternalStore } from "react";
import { useTheme } from "./ThemeProvider";
import { Sun, Moon, Droplets } from "lucide-react";
import { FaArrowUp } from "react-icons/fa";

const emptySubscribe = () => () => {};

/**
 * Floating Liquid-Water Theme Dock with buoyant animation, droplet morphing,
 * specular glass highlights, and expanding water ripple feedback on toggle.
 */
export default function ThemeToggle() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const { theme, toggleTheme } = useTheme();
  const [rippleKey, setRippleKey] = useState(0);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleToggle = () => {
    setRippleKey((k) => k + 1);
    toggleTheme();
  };

  if (!mounted) return null;

  const dark = theme === "dark";

  return (
    <div className="fixed bottom-6 right-5 sm:right-6 z-50 flex flex-col items-center gap-3 water-float">
      {/* Floating Water-Drop Scroll To Top */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`relative group w-11 h-11 rounded-full water-glass border flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer overflow-hidden ${
          dark
            ? "bg-gradient-to-br from-[#9cddfd]/20 via-[#081520]/80 to-[#8fd9fc]/15 border-[#9cddfd]/40 text-[#a9e0fc] hover:border-[#a9e0fc]"
            : "bg-gradient-to-br from-white/80 via-sky-100/70 to-sky-200/60 border-sky-300/70 text-sky-700 hover:border-sky-500"
        }`}
      >
        {/* Specular water highlight */}
        <span className="pointer-events-none absolute top-1 left-2 w-4 h-2 rounded-full bg-white/50 blur-[1px] -rotate-12" />
        <FaArrowUp className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </button>

      {/* Main Liquid-Glass Water-Droplet Theme Switcher */}
      <div className="relative flex items-center justify-center">
        {/* Expanding Water Ripple Ring on Click */}
        {rippleKey > 0 && (
          <span
            key={rippleKey}
            className={`pointer-events-none absolute inset-0 rounded-full border-2 water-ripple ${
              dark ? "border-[#a9e0fc]" : "border-sky-400"
            }`}
          />
        )}

        <button
          onClick={handleToggle}
          aria-label={dark ? "Switch to light mode" : "Switch to dark water mode"}
          title={dark ? "Water Dark Mode" : "Water Light Mode"}
          className={`relative group w-13 h-13 water-morph water-glass border flex items-center justify-center transition-all duration-500 hover:scale-110 active:scale-95 cursor-pointer overflow-hidden ${
            dark
              ? "bg-gradient-to-br from-[#a9e0fc]/30 via-[#071826]/85 to-[#8fd9fc]/25 border-[#a9e0fc]/50 text-[#a9e0fc]"
              : "bg-gradient-to-br from-white/85 via-sky-200/75 to-sky-300/60 border-sky-300/80 text-sky-700"
          }`}
        >
          {/* Liquid specular droplet gloss */}
          <span className="pointer-events-none absolute top-1.5 left-2.5 w-5 h-2.5 rounded-full bg-white/60 blur-[1px] -rotate-20" />
          <span className="pointer-events-none absolute bottom-1.5 right-2 w-2 h-2 rounded-full bg-white/40 blur-[0.5px]" />

          {/* Theme Icon + subtle droplet badge */}
          <div className="relative z-10 flex items-center justify-center">
            {dark ? (
              <Sun className="w-5 h-5 text-[#a9e0fc] transition-transform duration-500 group-hover:rotate-45" />
            ) : (
              <Moon className="w-5 h-5 text-sky-700 transition-transform duration-500 group-hover:-rotate-12" />
            )}
            <Droplets
              className={`w-2.5 h-2.5 absolute -bottom-1.5 -right-1.5 opacity-80 ${
                dark ? "text-[#9cddfd]" : "text-sky-500"
              }`}
            />
          </div>
        </button>
      </div>
    </div>
  );
}
