"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/components/ThemeProvider";
import { ExternalLink, Layers, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import ThemeToggle from "@/components/ThemeToggle";

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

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
        const response = await fetch("/api/projects");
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

        <main className="relative max-w-6xl mx-auto px-6 z-10">
          <section className="mb-14 max-w-2xl">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 text-xs font-mono font-bold tracking-widest uppercase rounded-full mb-4
            ${
              dark
                ? "bg-[#9cddfd]/10 text-[#a9e0fc] border border-[#9cddfd]/30"
                : "bg-blue-50 text-blue-700 border border-blue-100"
            }`}
            >
              <Layers className="w-3.5 h-3.5" /> Showcase
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none mb-4">
              Selected{" "}
              <span
                className={`bg-clip-text text-transparent bg-gradient-to-r
              ${
                dark
                  ? "from-[#a9e0fc] via-[#9cddfd] to-[#8fd9fc]"
                  : "from-blue-600 to-indigo-600"
              }`}
              >
                Projects
              </span>
            </h1>
            <p
              className={`text-base md:text-lg leading-relaxed ${
                dark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              A curated gallery of production deployments, architectural case
              studies, and open-source contributions.
            </p>
          </section>

          <div className="flex flex-wrap items-center gap-2 mb-12 border-b border-slate-200/40 dark:border-[#9cddfd]/15 pb-5">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`text-xs font-mono font-bold tracking-wider uppercase px-4 py-2 rounded-xl transition-all duration-300 cursor-pointer
                ${
                  activeFilter === filter
                    ? dark
                      ? "bg-[#9cddfd]/15 text-[#a9e0fc] border border-[#9cddfd]/40 shadow-[0_0_20px_rgba(156,221,253,0.18)]"
                      : "bg-blue-600 text-white shadow-md shadow-blue-500/10"
                    : dark
                    ? "text-slate-400 hover:text-[#a9e0fc] hover:bg-[#9cddfd]/10 border border-transparent"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50 border border-transparent"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className={`rounded-2xl border overflow-hidden flex flex-col h-72 animate-pulse ${
                    dark
                      ? "border-white/10 bg-white/5"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div
                    className={`h-36 w-full ${
                      dark ? "bg-white/5" : "bg-slate-100"
                    }`}
                  />
                  <div className="p-4 flex flex-col gap-2.5 flex-grow">
                    <div
                      className={`h-3.5 w-20 rounded ${
                        dark ? "bg-white/10" : "bg-slate-200"
                      }`}
                    />
                    <div
                      className={`h-5 w-3/4 rounded ${
                        dark ? "bg-white/10" : "bg-slate-200"
                      }`}
                    />
                    <div
                      className={`h-3.5 w-full rounded ${
                        dark ? "bg-white/5" : "bg-slate-100"
                      }`}
                    />
                    <div className="flex gap-1.5 mt-auto">
                      <div
                        className={`h-4 w-14 rounded ${
                          dark ? "bg-white/10" : "bg-slate-200"
                        }`}
                      />
                      <div
                        className={`h-4 w-14 rounded ${
                          dark ? "bg-white/10" : "bg-slate-200"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    layout
                    key={project._id || project.title}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.04,
                      type: "spring",
                      stiffness: 110,
                    }}
                    whileHover={{ y: -5 }}
                    className={`group relative rounded-2xl border overflow-hidden flex flex-col h-full transition-all duration-500
                    ${
                      dark
                        ? "border-[#9cddfd]/20 bg-gradient-to-br from-[#081520]/90 via-[#050d14]/90 to-[#030609]/95 backdrop-blur-xl hover:border-[#a9e0fc]/50 shadow-[0_14px_36px_rgba(0,0,0,0.4)]"
                        : "border-slate-200 bg-white hover:border-blue-300 shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-blue-500/5"
                    }`}
                  >
                    <div
                      className={`relative h-36 sm:h-40 w-full overflow-hidden flex items-center justify-center border-b text-4xl select-none transition-colors duration-500
                      ${dark ? "border-white/5 bg-white/5" : "border-slate-100 bg-slate-50"}`}
                    >
                      <div
                        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-b
                        ${
                          dark
                            ? "from-cyan-500/10 via-transparent to-transparent"
                            : "from-blue-500/5 via-transparent to-transparent"
                        }`}
                      />

                      {project.isEmbedImage ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <span className="transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6 drop-shadow-2xl">
                          {project.image}
                        </span>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`absolute top-3 right-3 p-2 rounded-full border opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 z-20
                          ${
                            dark
                              ? "bg-[#06131f]/90 text-[#a9e0fc] border-[#9cddfd]/30 hover:bg-[#9cddfd] hover:text-slate-950"
                              : "bg-white/90 text-blue-600 border-slate-200"
                          }`}
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    <div className="p-4 flex flex-col flex-grow">
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className={`text-[10px] tracking-widest font-mono font-bold uppercase
                          ${dark ? "text-[#9cddfd]" : "text-blue-600"}`}
                        >
                          {project.category}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold mb-1.5 tracking-tight group-hover:text-blue-600 dark:group-hover:text-[#a9e0fc] transition-colors">
                        {project.title}
                      </h3>

                      <p
                        className={`text-xs leading-relaxed mb-3.5 flex-grow line-clamp-3 ${
                          dark ? "text-slate-400" : "text-slate-600"
                        }`}
                      >
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-3.5">
                        {project.tags &&
                          project.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`text-[10px] font-mono px-2 py-0.5 rounded-md font-medium border
                              ${
                                dark
                                  ? "bg-[#9cddfd]/5 text-slate-300 border-[#9cddfd]/15"
                                  : "bg-slate-50 text-slate-600 border-slate-100"
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                      </div>

                      <div
                        className={`flex flex-wrap items-center gap-3 pt-3 border-t ${
                          dark ? "border-[#9cddfd]/10" : "border-slate-100"
                        }`}
                      >
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center gap-1 text-[11px] font-semibold tracking-wide uppercase transition-colors
                            ${
                              dark
                                ? "text-slate-200 hover:text-[#a9e0fc]"
                                : "text-slate-800 hover:text-blue-600"
                            }`}
                          >
                            <ExternalLink className="w-3 h-3" /> Live Demo
                          </a>
                        )}
                        {project.githubUrlClint && (
                          <a
                            href={project.githubUrlClint}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center gap-1 text-[11px] font-semibold tracking-wide uppercase transition-colors
                            ${
                              dark
                                ? "text-slate-400 hover:text-[#a9e0fc]"
                                : "text-slate-500 hover:text-slate-800"
                            }`}
                          >
                            <GithubIcon className="w-3 h-3" />
                            <span className="text-[10px]">
                              Client
                            </span>
                          </a>
                        )}
                        {project.githubUrlServer && (
                          <a
                            href={project.githubUrlServer}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center gap-1 text-[11px] font-semibold tracking-wide uppercase transition-colors
                            ${
                              dark
                                ? "text-slate-400 hover:text-[#a9e0fc]"
                                : "text-slate-500 hover:text-slate-800"
                            }`}
                          >
                            <GithubIcon className="w-3 h-3" />{" "}
                            <span className="text-[10px]">
                              Server
                            </span>
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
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