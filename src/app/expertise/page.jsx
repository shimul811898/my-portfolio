"use client";

import Header from "@/components/Header";
import ThemeToggle from "@/components/ThemeToggle";
import { useTheme } from "@/components/ThemeProvider";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiHeroui,
  SiShadcnui,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiGit,
  SiGithub,
  SiNpm,
  SiFigma,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

const techStack = [
  { name: "JAVASCRIPT", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "TYPESCRIPT", Icon: SiTypescript, color: "#3178C6" },
  { name: "JAVA", Icon: FaJava, color: "#5382A1" },
  { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", Icon: SiCss, color: "#264DE4" },
  { name: "REACT", Icon: SiReact, color: "#61DAFB" },
  { name: "NEXT.JS", Icon: SiNextdotjs, adaptiveColor: true },
  { name: "TAILWIND", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "HEROUI", Icon: SiHeroui, color: "#006FEE" },
  { name: "SHADCN/UI", Icon: SiShadcnui, adaptiveColor: true },
  { name: "NODE.JS", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: "EXPRESS", Icon: SiExpress, adaptiveColor: true },
  { name: "MONGODB", Icon: SiMongodb, color: "#47A248" },
  { name: "FIREBASE", Icon: SiFirebase, color: "#FFCA28" },
  { name: "GIT", Icon: SiGit, color: "#F05032" },
  { name: "VS CODE", Icon: VscVscode, color: "#007ACC" },
  { name: "GITHUB", Icon: SiGithub, adaptiveColor: true },
  { name: "NPM", Icon: SiNpm, color: "#CB3837" },
  { name: "FIGMA", Icon: SiFigma, color: "#F24E1E" },
];

export function ExpertisePage() {
  const pathname = usePathname();
  const isStandalone = pathname === "/expertise";
  const { theme } = useTheme();
  const dark = theme === "dark";

  return (
    <div>
      {isStandalone && (
        <>
          <Header />
          <ThemeToggle />
        </>
      )}

      <div
        className={`relative transition-colors duration-500 overflow-x-hidden font-sans ${
          isStandalone
            ? `min-h-screen pt-28 pb-24 ${
                dark
                  ? "bg-gradient-to-br from-[#030609] via-[#06131f] to-[#0c2638] text-slate-100"
                  : "bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50 text-slate-900"
              }`
            : `py-20 bg-transparent ${dark ? "text-slate-100" : "text-slate-900"}`
        }`}
      >
        {dark && isStandalone && (
          <>
            <div
              className="fixed inset-0 pointer-events-none z-0
              bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem]
              [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
            />
            <div
              className="fixed inset-0 pointer-events-none z-0
              bg-[radial-gradient(circle_at_top,rgba(156,221,253,0.12),transparent_60%)]"
            />
          </>
        )}

        <main className="relative max-w-[980px] mx-auto px-4 sm:px-6 z-10">
          <div className="text-center mb-12 sm:mb-16">
            <h1
              className={`text-3xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase ${
                dark ? "text-white" : "text-slate-900"
              }`}
            >
              MY TECH STACK
            </h1>
          </div>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-8 sm:gap-x-7 sm:gap-y-10">
            {techStack.map(({ name, Icon, color, adaptiveColor }, index) => {
              const iconColor = adaptiveColor
                ? dark
                  ? "#FFFFFF"
                  : "#0F172A"
                : color;

              return (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.03 }}
                  className="group flex flex-col items-center gap-3 w-[84px] sm:w-[96px]"
                >
                  <div
                    className={`w-20 h-20 sm:w-22 sm:h-22 rounded-full border flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1.5 group-hover:scale-105 ${
                      dark
                        ? "bg-white/[0.02] border-[#9cddfd]/25 group-hover:border-[#a9e0fc]/80 group-hover:bg-[#9cddfd]/10 group-hover:shadow-[0_0_25px_rgba(156,221,253,0.28)]"
                        : "bg-white border-slate-300 shadow-sm group-hover:border-blue-500/60 group-hover:shadow-md"
                    }`}
                  >
                    <Icon
                      className="w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-300 group-hover:scale-110"
                      style={{ color: iconColor }}
                    />
                  </div>
                  <span
                    className={`text-[11px] sm:text-xs font-mono font-semibold tracking-widest uppercase text-center transition-colors duration-200 ${
                      dark
                        ? "text-slate-300 group-hover:text-white"
                        : "text-slate-700 group-hover:text-slate-950"
                    }`}
                  >
                    {name}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}

export default ExpertisePage;
