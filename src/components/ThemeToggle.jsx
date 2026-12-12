"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "./ThemeProvider";
import { Sun, Moon } from "lucide-react";
import { FaArrowUp } from "react-icons/fa";

const emptySubscribe = () => () => {};

export default function ThemeToggle() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const { theme, toggleTheme } = useTheme();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // Do not render anything until client-side hydration is complete
  if (!mounted) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <button
        onClick={scrollToTop}
        className="p-3 bg-white dark:bg-[#081520]/90 text-slate-800 dark:text-[#a9e0fc] rounded-full shadow-xl border border-slate-200 dark:border-[#9cddfd]/30 hover:dark:bg-[#9cddfd]/20 hover:dark:border-[#a9e0fc]/60 transition-all cursor-pointer"
        aria-label="Scroll to top"
      >
        <FaArrowUp className="w-5 h-5" />
      </button>
      <button
        onClick={toggleTheme}
        className="p-3 bg-white dark:bg-[#081520]/90 text-slate-800 dark:text-[#a9e0fc] rounded-full shadow-xl border border-slate-200 dark:border-[#9cddfd]/30 hover:dark:bg-[#9cddfd]/20 hover:dark:border-[#a9e0fc]/60 transition-all cursor-pointer"
        aria-label="Toggle theme"
      >
        {theme === "dark" ? <Sun className="w-5 h-5 text-[#a9e0fc]" /> : <Moon className="w-5 h-5" />}
      </button>
    </div>
  );
}
