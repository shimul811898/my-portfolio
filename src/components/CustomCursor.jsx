"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label[for], [data-cursor="pointer"]';

/**
 * Renders the custom 6-point asymmetric starburst cursor across all pages on desktop pointers.
 */
export default function CustomCursor() {
  const { theme } = useTheme();
  const dark = theme === "dark";
  const cursorRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mediaQuery.matches) return;

    const root = document.documentElement;
    root.classList.add("custom-cursor-active");

    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setVisible((prev) => (prev ? prev : true));

      const target = e.target;
      const isInteractive =
        target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR));
      setHovering((prev) => (prev === isInteractive ? prev : isInteractive));
    };

    const handleMouseLeave = () => {
      setVisible(false);
      setHovering(false);
      setPressed(false);
    };

    const handleMouseDown = () => setPressed(true);
    const handleMouseUp = () => setPressed(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      root.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[9999] pointer-events-none transition-opacity duration-150 will-change-transform ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{ transform: "translate3d(-100px, -100px, 0)" }}
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 transition-transform duration-150 ease-out ${
          pressed
            ? "scale-75 rotate-12"
            : hovering
            ? "scale-125 rotate-[15deg]"
            : "scale-100 rotate-0"
        }`}
      >
        <svg
          width="30"
          height="30"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            filter: dark
              ? "drop-shadow(0 0 8px rgba(169, 224, 252, 0.55))"
              : "drop-shadow(0 2px 6px rgba(15, 23, 42, 0.28))",
          }}
        >
          <path
            d="M39 8 L52 38 L71 27 L59 46 L82 54 L58 57 L61 93 L47 63 L22 76 L39 53 L14 46 L42 43 Z"
            fill={dark ? "#ffffff" : "#0f172a"}
            stroke={dark ? "rgba(3, 6, 9, 0.65)" : "rgba(255, 255, 255, 0.9)"}
            strokeWidth="3"
            strokeLinejoin="miter"
            paintOrder="stroke"
          />
        </svg>
      </div>
    </div>
  );
}
