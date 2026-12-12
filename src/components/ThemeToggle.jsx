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
      <button onClick={scrollToTop} className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-xl border dark:border-slate-700 cursor-pointer" aria-label="Scroll to top">
        <FaArrowUp className="w-5 h-5" />
      </button>
      <button onClick={toggleTheme} className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-xl border dark:border-slate-700 cursor-pointer" aria-label="Toggle theme">
        {theme === "dark" ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
      </button>
    </div>
  );
}
