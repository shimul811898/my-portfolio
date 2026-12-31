"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/components/ThemeProvider";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import ThemeToggle from "@/components/ThemeToggle";

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

function normalizeExternalUrl(value) {
  const trimmed = value?.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^https?:\/[^/]/i.test(trimmed)) {
    return trimmed.replace(/^(https?:)\/+/, "$1//");
  }
  if (/^(mailto:|tel:|#)/i.test(trimmed)) return trimmed;
  const withoutLeadingSlash = trimmed.replace(/^\/+/, "");
  return `https://${withoutLeadingSlash}`;
}

function normalizeImageSrc(value) {
  const trimmed = value?.trim();
  if (!trimmed) return "/assest/Medicare.png";
  if (/^(data:image\/|https?:\/\/|\/)/i.test(trimmed)) return trimmed;
  if (/^assest\//i.test(trimmed)) return `/${trimmed}`;
  return `https://${trimmed}`;
}

export default function ProjectsPage() {
  const pathname = usePathname();
  const isStandalone = pathname === "/project";
  const { theme } = useTheme();
  const dark = theme === "dark";
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProjects() {
      try {
        const response = await fetch("/api/projects", { cache: "no-store" });
        const data = await response.json();
        if (data.success && Array.isArray(data.projects)) {
          setProjects(data.projects);
        }
      } catch (error) {
        console.error("Failed to fetch projects from MongoDB:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, []);

  const filters = ["ALL", "FULLSTACK", "FRONTEND", "UI/UX"];

  const filteredProjects =
    activeFilter === "ALL"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const projectRows = [];
  for (let i = 0; i < filteredProjects.length; i += 2) {
    projectRows.push(filteredProjects.slice(i, i + 2));
  }

  return (
    <>
      {isStandalone && (
        <>
          <Header />
          <ThemeToggle />
        </>
      )}
      <div
        className={`transition-colors duration-500 overflow-x-hidden font-sans
        ${
          isStandalone
            ? `min-h-screen pt-24 pb-20 ${
                dark
                  ? "bg-gradient-to-br from-[#030609] via-[#06131f] to-[#0c2638] text-slate-100"
                  : "bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50 text-slate-900"
              }`
            : `py-16 bg-transparent ${dark ? "text-slate-100" : "text-slate-900"}`
        }`}
      >
        {dark && isStandalone && (
          <>
            <div
              className="fixed inset-0 pointer-events-none z-0
            bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:5rem_5rem]"
            />
            <div className="fixed top-20 right-1/4 w-[400px] h-[400px] pointer-events-none z-0 rounded-full bg-[#9cddfd]/10 blur-[120px]" />
            <div className="fixed bottom-20 left-1/4 w-[400px] h-[400px] pointer-events-none z-0 rounded-full bg-[#8fd9fc]/10 blur-[120px]" />
          </>
        )}

        <main className="relative max-w-5xl mx-auto px-5 sm:px-6 z-10">
          {/* Top Editorial Header Row */}
          <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase leading-none">
                <span className={dark ? "text-white" : "text-slate-900"}>
                  PROJECTS
                </span>
              </h1>
              <p
                className={`text-sm sm:text-base mt-2 tracking-tight font-medium ${
                  dark ? "text-[#a9e0fc]/85" : "text-slate-600"
                }`}
              >
                websites, apps &amp; case studies
              </p>
            </div>

            {/* Right Playful Callout + Portrait Cutout */}
            <div className="flex items-end gap-3 self-start md:self-auto">
              <div className="relative pb-1">
                <p
                  className={`text-xs sm:text-sm font-medium leading-snug text-right ${
                    dark ? "text-slate-200" : "text-slate-700"
                  }`}
                >
                  want to judge me?
                  <br />
                  <span className={dark ? "text-[#a9e0fc]" : "text-blue-600"}>
                    Look at my projects, hahaha
                  </span>
                </p>
              </div>

              <div className="relative flex items-end">
                {/* Hand-drawn curved arrow pointing toward callout text */}
                <svg
                  width="36"
                  height="28"
                  viewBox="0 0 40 32"
                  fill="none"
                  className={`-mr-2 mb-3 shrink-0 ${
                    dark ? "text-[#a9e0fc]" : "text-slate-800"
                  }`}
                >
                  <path
                    d="M34 4 C29 19, 17 24, 5 22"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M10 17 L4 22 L10 27"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="w-16 h-20 sm:w-20 sm:h-24 overflow-hidden flex items-end justify-center shrink-0">
                  <img
                    src="/assest/shimul.png"
                    alt="Shimul"
                    className="w-full h-full object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Compact Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-slate-300/60 dark:border-[#9cddfd]/15 pb-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`text-[11px] font-mono font-bold tracking-wider uppercase px-3.5 py-1.5 rounded-lg transition-all duration-300 cursor-pointer
                ${
                  activeFilter === filter
                    ? dark
                      ? "bg-[#9cddfd]/15 text-[#a9e0fc] border border-[#9cddfd]/40 shadow-[0_0_16px_rgba(156,221,253,0.18)]"
                      : "bg-slate-900 text-white shadow-sm"
                    : dark
                    ? "text-slate-400 hover:text-[#a9e0fc] hover:bg-[#9cddfd]/10 border border-transparent"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 border border-transparent"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="rounded-[26px] p-4 sm:p-5 bg-[#05080d] border border-white/10 h-80 animate-pulse flex flex-col"
                >
                  <div className="h-44 w-full rounded-2xl bg-white/5" />
                  <div className="pt-4 space-y-2.5">
                    <div className="h-5 w-1/2 rounded bg-white/10" />
                    <div className="h-3.5 w-full rounded bg-white/5" />
                    <div className="h-3.5 w-4/5 rounded bg-white/5" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="relative">
              {/* Vertical Center Crosshair Divider Line on Desktop */}
              {filteredProjects.length > 1 && (
                <div
                  aria-hidden="true"
                  className={`hidden md:block absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-[3px] rounded-full pointer-events-none z-10 ${
                    dark ? "bg-[#9cddfd]/25" : "bg-slate-900/80"
                  }`}
                />
              )}

              <AnimatePresence mode="popLayout">
                <div className="space-y-2">
                  {projectRows.map((row, rowIndex) => (
                    <div key={`row-${rowIndex}`}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 py-4">
                        {row.map((project, colIndex) => {
                          const globalIndex = rowIndex * 2 + colIndex;
                          const primaryHref = project.liveUrl
                            ? normalizeExternalUrl(project.liveUrl)
                            : project.githubUrlClint
                            ? normalizeExternalUrl(project.githubUrlClint)
                            : "";

                          return (
                            <motion.div
                              layout
                              key={project._id || project.title}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.94 }}
                              transition={{
                                duration: 0.4,
                                delay: globalIndex * 0.05,
                                type: "spring",
                                stiffness: 120,
                              }}
                              whileHover={{ y: -4 }}
                              className={`group rounded-[26px] p-4 sm:p-5 flex flex-col justify-between border transition-all duration-300 ${
                                dark
                                  ? "bg-[#04070c] border-[#9cddfd]/20 hover:border-[#a9e0fc]/55 shadow-[0_20px_45px_rgba(0,0,0,0.55)]"
                                  : "bg-[#070a0f] border-slate-800 hover:border-blue-500/60 shadow-[0_20px_45px_-12px_rgba(15,23,42,0.35)]"
                              }`}
                            >
                              <div>
                                {/* Inset Mockup Preview Frame */}
                                <div className="relative h-44 sm:h-48 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#232933] via-[#151a22] to-[#0b0e14] flex items-center justify-center select-none border border-white/10">
                                  {project.isEmbedImage ? (
                                    <img
                                      src={normalizeImageSrc(project.image)}
                                      alt={project.title}
                                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                  ) : (
                                    <span className="text-4xl transition-transform duration-500 group-hover:scale-110">
                                      {project.image}
                                    </span>
                                  )}

                                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />

                                  {/* Bottom-Right Diagonal Arrow Button */}
                                  {primaryHref && (
                                    <a
                                      href={primaryHref}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`Open ${project.title}`}
                                      className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-black/55 backdrop-blur-sm border border-white/15 text-white hover:text-[#a9e0fc] hover:border-[#a9e0fc]/60 flex items-center justify-center transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 z-20"
                                    >
                                      <ArrowUpRight className="w-4 h-4" />
                                    </a>
                                  )}
                                </div>

                                {/* Title + Italic Editorial Description */}
                                <div className="pt-4 px-1">
                                  <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-white group-hover:text-[#a9e0fc] transition-colors">
                                    {project.title}
                                  </h3>
                                  <p className="text-xs leading-relaxed italic text-slate-300/90 mt-1.5 line-clamp-3">
                                    {project.description}
                                  </p>
                                </div>
                              </div>

                              {/* Compact Footer: Tags + Action Links */}
                              <div className="mt-4 pt-3 px-1 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap gap-1">
                                  {project.tags?.slice(0, 3).map((tag) => (
                                    <span
                                      key={tag}
                                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.06] text-slate-300 border border-white/10"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>

                                <div className="flex items-center gap-3">
                                  {project.liveUrl && (
                                    <a
                                      href={normalizeExternalUrl(project.liveUrl)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-[#a9e0fc] hover:text-white transition-colors"
                                    >
                                      <ExternalLink className="w-3 h-3" /> Live
                                    </a>
                                  )}
                                  {project.githubUrlClint && (
                                    <a
                                      href={normalizeExternalUrl(
                                        project.githubUrlClint
                                      )}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400 hover:text-[#a9e0fc] transition-colors"
                                    >
                                      <GithubIcon className="w-3 h-3" /> Client
                                    </a>
                                  )}
                                  {project.githubUrlServer && (
                                    <a
                                      href={normalizeExternalUrl(
                                        project.githubUrlServer
                                      )}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400 hover:text-[#a9e0fc] transition-colors"
                                    >
                                      <GithubIcon className="w-3 h-3" /> Server
                                    </a>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>

                      {/* Horizontal Crosshair Divider Line between Rows */}
                      {rowIndex < projectRows.length - 1 && (
                        <div
                          aria-hidden="true"
                          className={`my-2 h-[3px] w-full rounded-full ${
                            dark ? "bg-[#9cddfd]/25" : "bg-slate-900/80"
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </AnimatePresence>
            </div>
          )}

          <div className="flex justify-center mt-12 mb-6">
            <a
              href="https://github.com/shimul811898?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 transform hover:-translate-y-1 active:scale-95 shadow-[0_4px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.15)]
              ${
                dark
                  ? "bg-gradient-to-r from-[#a9e0fc] to-[#8fd9fc] hover:from-[#bae6fd] hover:to-[#9cddfd] text-slate-950 shadow-[#9cddfd]/20"
                  : "bg-[#0f172a] hover:bg-[#1e293b] text-white"
              }`}
            >
              <span>View All Projects on GitHub</span>
              <span className="text-xs">❯</span>
            </a>
          </div>
        </main>
      </div>
    </>
  );
}
