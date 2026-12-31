import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <main className="relative min-h-[88vh] pt-28 pb-14 lg:pt-32 lg:pb-16 flex flex-col justify-center bg-transparent overflow-x-clip transition-colors duration-500">
      {/* Soft ambient theme glow */}
      <div className="absolute top-[8%] right-[6%] w-[420px] h-[420px] rounded-full bg-sky-400/10 dark:bg-[#9cddfd]/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Clean Portrait Frame */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="relative w-60 h-72 sm:w-64 sm:h-80 lg:w-72 lg:h-[22rem] flex items-center justify-center">
              <div className="absolute -inset-2 rounded-[2rem] bg-sky-400/15 dark:bg-[#9cddfd]/15 blur-2xl pointer-events-none" />
              <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden border border-slate-200/80 dark:border-[#9cddfd]/25 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.2)] dark:shadow-[0_20px_50px_-15px_rgba(156,221,253,0.18)]">
                <img
                  src="/assest/banner-shimul.jpg"
                  alt="Mahafuzur Rahman Shimul"
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* Right: Bold Editorial Typography + Bio + CTA Buttons */}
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

            <p className="max-w-lg mx-auto md:mx-0 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 text-center md:text-left">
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

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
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
      </div>
    </main>
  );
}
