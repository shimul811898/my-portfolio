import { ArrowRight, ArrowUpRight, Download, MapPin } from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiGit,
  SiFigma,
} from "react-icons/si";

const toolkitItems = [
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Tailwind", Icon: SiTailwindcss },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "Git", Icon: SiGit },
  { name: "Figma", Icon: SiFigma },
];

export default function Hero() {
  return (
    <main className="relative min-h-screen pt-28 pb-16 lg:pt-32 lg:pb-20 flex flex-col justify-center bg-transparent overflow-x-clip transition-colors duration-500">
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(156,221,253,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(156,221,253,0.04)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_65%,transparent_100%)]"
      />

      {/* Soft ambient theme glow */}
      <div className="absolute top-[6%] right-[5%] w-[420px] h-[420px] rounded-full bg-sky-400/10 dark:bg-[#9cddfd]/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full space-y-16 lg:space-y-20">
        {/* ── UPPER EDITORIAL HERO ROW ───────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Clean Cutout Portrait fading smoothly at bottom */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="relative w-56 h-72 sm:w-64 sm:h-80 lg:w-72 lg:h-96 flex items-end justify-center">
              <div className="absolute inset-x-4 bottom-6 h-40 rounded-full bg-sky-400/15 dark:bg-[#9cddfd]/15 blur-2xl pointer-events-none" />
              <img
                src="/assest/shimul.png"
                alt="Mahafuzur Rahman Shimul"
                className="relative z-10 w-full h-full object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)] transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Right: Bold Editorial Typography + Chips + CTA Buttons */}
          <div className="md:col-span-7 text-center md:text-left space-y-5">
            <div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-black tracking-tight leading-[0.95] text-slate-900 dark:text-white">
                Portfolio
              </h1>
              <p className="text-xl sm:text-2xl lg:text-[1.75rem] font-bold tracking-tight mt-2.5 text-slate-800 dark:text-[#a9e0fc]">
                Mahafuzur Rahman Shimul
              </p>
              <p className="text-sm sm:text-base font-medium text-slate-500 dark:text-slate-400 mt-1">
                MERN Stack Web Developer
              </p>
            </div>

            {/* Meta Chips Row (Location + Availability) */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-semibold tracking-wider uppercase border border-slate-300/80 dark:border-[#9cddfd]/25 bg-white/70 dark:bg-[#081520]/70 text-slate-700 dark:text-slate-200">
                <MapPin className="w-3 h-3 text-sky-600 dark:text-[#9cddfd]" />
                Gazipur, BD
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-[11px] font-semibold tracking-wider uppercase border border-slate-300/80 dark:border-[#9cddfd]/25 bg-white/70 dark:bg-[#081520]/70 text-slate-700 dark:text-slate-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-[#a9e0fc] animate-pulse" />
                Available for Work
              </span>
            </div>

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <a
                href="#project"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg text-xs sm:text-sm font-semibold bg-slate-900 hover:bg-slate-800 dark:bg-gradient-to-r dark:from-[#a9e0fc] dark:to-[#8fd9fc] dark:hover:from-[#bae6fd] dark:hover:to-[#9cddfd] text-white dark:text-slate-950 shadow-md dark:shadow-[#9cddfd]/20 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer group"
              >
                <span>See the work</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="mailto:mahafuzur181163@gmail.com?subject=Hi Shimul, Let's Connect!&body=Hello Shimul,"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-xs sm:text-sm font-semibold border border-slate-300 dark:border-[#9cddfd]/30 bg-white/70 dark:bg-[#081520]/60 hover:bg-slate-100 dark:hover:bg-[#9cddfd]/15 text-slate-800 dark:text-slate-100 dark:hover:text-[#a9e0fc] transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>Get in touch</span>
              </a>

              <a
                href="/Md_Mahafuzur_Rahman_Shimul_Resume.pdf"
                download="Md_Mahafuzur_Rahman_Shimul_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg text-xs sm:text-sm font-semibold border border-slate-300/80 dark:border-[#9cddfd]/20 bg-white/50 dark:bg-transparent hover:bg-slate-100 dark:hover:bg-[#9cddfd]/10 text-slate-700 dark:text-slate-300 dark:hover:text-[#a9e0fc] transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>Resume</span>
                <Download className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* ── LOWER SPLIT: ABOUT ME + TOOLKIT 4x2 GRID ───────────── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start pt-4">
          {/* Left: About Me Summary Block */}
          <div className="md:col-span-5 space-y-4 text-center md:text-left">
            <div className="inline-block px-3.5 py-1.5 rounded-md bg-slate-900 dark:bg-gradient-to-r dark:from-[#a9e0fc] dark:to-[#8fd9fc] text-white dark:text-slate-950 text-sm font-bold tracking-tight shadow-sm">
              About me
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 max-w-md mx-auto md:mx-0">
              I&apos;m a{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">
                CST student &amp; Full-Stack MERN Developer
              </strong>{" "}
              focused on building modern, responsive, and{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">
                scalable web applications
              </strong>{" "}
              with clean UI and smooth UX.
            </p>

            <div>
              <a
                href="#about"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-900 dark:text-[#a9e0fc] border-b border-slate-400/60 dark:border-[#9cddfd]/40 pb-0.5 hover:border-slate-900 dark:hover:border-[#a9e0fc] transition-colors group"
              >
                <span>More about me</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right: Toolkit 4x2 Icon Grid */}
          <div className="md:col-span-7 space-y-5 flex flex-col items-center md:items-start">
            <div className="inline-block px-3.5 py-1.5 rounded-md bg-slate-900 dark:bg-gradient-to-r dark:from-[#a9e0fc] dark:to-[#8fd9fc] text-white dark:text-slate-950 text-sm font-bold tracking-tight shadow-sm">
              Toolkit
            </div>

            <div className="grid grid-cols-4 gap-3.5 sm:gap-5 w-full max-w-md md:max-w-lg">
              {toolkitItems.map(({ name, Icon }) => (
                <div
                  key={name}
                  className="group flex flex-col items-center gap-2"
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-slate-900 dark:bg-[#081520]/90 border border-slate-800 dark:border-[#9cddfd]/25 group-hover:border-sky-500 dark:group-hover:border-[#a9e0fc] text-white dark:text-[#a9e0fc] flex items-center justify-center shadow-md dark:shadow-[0_6px_20px_-6px_rgba(156,221,253,0.2)] transition-all duration-300 group-hover:-translate-y-1">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-[#a9e0fc] transition-colors text-center">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
