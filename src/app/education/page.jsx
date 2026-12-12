"use client";

import { useState } from "react";
import Header from "@/components/Header";
import ThemeToggle from "@/components/ThemeToggle";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/ThemeProvider";
import {
  GraduationCap,
  BookOpen,
  Award,
  School,
  MapPin,
  Calendar,
  Sparkles,
  BookMarked,
  Star,
  Globe,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

export default function EducationPage() {
  const pathname = usePathname();
  const isStandalone = pathname === "/education";
  const { theme } = useTheme();
  const dark = theme === "dark";
  const [eduFilter, setEduFilter] = useState("All");

  const qualifications = [
    {
      index: "01",
      shortCode: "DIPLOMA CST",
      eyebrow: "CURRENT DEGREE",
      title: "Diploma In Computer Science & Technology",
      status: "Current",
      institution: "Kurigram Polytechnic Institute",
      location: "Kurigram, Bangladesh",
      duration: "2023 - Present",
      accent: "from-cyan-500/20 via-blue-600/10 to-purple-600/20",
      iconType: "graduation",
      tags: ["Programming Contest Finalist", "Open Source Contributor", "Leadership Role"],
    },
    {
      index: "02",
      shortCode: "SSC",
      eyebrow: "SECONDARY SCHOOL",
      title: "Secondary School Certificate (SSC)",
      status: "Completed",
      institution: "Bagher Bazar High School",
      location: "Bagher Bazar, Gazipur",
      duration: "2023",
      accent: "from-violet-500/20 via-purple-600/10 to-fuchsia-600/20",
      iconType: "school",
      tags: ["GPA 4.83", "Best Student Award"],
    },
    {
      index: "03",
      shortCode: "MERN STACK",
      eyebrow: "PROFESSIONAL COURSE",
      title: "MERN Stack Development",
      status: "Certification",
      institution: "Programming Hero",
      location: "Online",
      duration: "2025",
      accent: "from-emerald-500/20 via-teal-600/10 to-cyan-600/20",
      iconType: "award",
      tags: ["Full-Stack Certified", "15+ Projects", "API Integration"],
    },
    {
      index: "04",
      shortCode: "PSC",
      eyebrow: "PRIMARY SCHOOL",
      title: "Primary School Certificate (PSC)",
      status: "Completed",
      institution: "Sks Noton Kuri Biddapith",
      location: "BharatKhali, Saghata, Gaibandha",
      duration: "2017",
      accent: "from-amber-500/20 via-orange-600/10 to-purple-600/20",
      iconType: "building",
      tags: ["GPA 5.00"],
    },
  ];

  const stats = [
    { label: "Qualifications", count: "4", icon: BookMarked, color: "text-blue-500 bg-blue-500/10" },
    { label: "Certifications", count: "4+", icon: Award, color: "text-purple-500 bg-purple-500/10" },
    { label: "GPA Average", count: "4.8+", icon: Star, color: "text-yellow-500 bg-yellow-500/10" },
    { label: "Skills", count: "10+", icon: Globe, color: "text-emerald-500 bg-emerald-500/10" },
  ];

  const filteredQualifications =
    eduFilter === "All"
      ? qualifications
      : qualifications.filter((q) => q.status.toLowerCase() === eduFilter.toLowerCase());

  const renderCardIcon = (type) => {
    const classStr = "w-5 h-5";
    switch (type) {
      case "graduation":
        return <GraduationCap className={classStr} />;
      case "building":
        return <School className={classStr} />;
      case "school":
        return <BookOpen className={classStr} />;
      case "award":
        return <Award className={classStr} />;
      default:
        return <GraduationCap className={classStr} />;
    }
  };

  return (
    <>
      {isStandalone && (
        <>
          <Header />
          <ThemeToggle />
        </>
      )}
      <div
        className={`transition-colors duration-500 overflow-x-hidden font-sans ${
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

        <main className="relative max-w-6xl mx-auto px-6 z-10 space-y-12">
          {/* ── HEADER INTRO ──────────────────────────────── */}
          <section className="max-w-2xl">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 text-xs font-mono font-bold tracking-widest uppercase rounded-full mb-4 ${
                dark
                  ? "bg-[#9cddfd]/10 text-[#a9e0fc] border border-[#9cddfd]/30"
                  : "bg-blue-50 text-blue-700 border border-blue-100"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" /> Academic Journey
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none mb-4">
              Education &{" "}
              <span
                className={`bg-clip-text text-transparent bg-gradient-to-r ${
                  dark ? "from-[#a9e0fc] via-[#9cddfd] to-[#8fd9fc]" : "from-blue-600 to-indigo-600"
                }`}
              >
                Qualifications
              </span>
            </h1>
            <p className={`text-base md:text-lg leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>
              My academic journey and continuous learning in tech &amp; beyond.
            </p>
          </section>

          {/* ── TABS FILTER ───────────────────────────────── */}
          <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-slate-200/40 dark:border-[#9cddfd]/15 pb-5">
            {["All", "Current", "Completed", "Certification"].map((tab) => (
              <button
                key={tab}
                onClick={() => setEduFilter(tab)}
                className={`text-xs font-mono font-bold tracking-wider uppercase px-4 py-2 rounded-xl transition-all duration-300 active:scale-95 cursor-pointer ${
                  eduFilter === tab
                    ? dark
                      ? "bg-[#9cddfd]/15 text-[#a9e0fc] border border-[#9cddfd]/40 shadow-[0_0_20px_rgba(156,221,253,0.18)]"
                      : "bg-blue-600 text-white shadow-md shadow-blue-500/10"
                    : dark
                      ? "text-slate-400 hover:text-[#a9e0fc] hover:bg-[#9cddfd]/10 border border-transparent"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50 border border-transparent"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mx-auto">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`border rounded-3xl p-5 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-all duration-300 ${
                  dark ? "bg-[#081520]/70 border-[#9cddfd]/20 hover:border-[#a9e0fc]/50 text-white" : "bg-white border-slate-200/80 text-slate-800"
                }`}
              >
                <div className={`p-2.5 rounded-2xl ${stat.color} mb-3 flex items-center justify-center`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <span className="text-2xl md:text-3xl font-black tracking-tight">{stat.count}</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* ── QUALIFICATIONS CARDS GRID (CHAMFERED RUNNING LIGHT) ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-4">
            {filteredQualifications.map((item, idx) => (
              <div
                key={item.title}
                style={{
                  clipPath: "polygon(0 0, calc(100% - 46px) 0, 100% 46px, 100% 100%, 0 100%)",
                }}
                className={`group relative overflow-hidden rounded-[28px] p-[1.5px] transition-transform duration-500 hover:-translate-y-1.5 ${
                  dark
                    ? "bg-[#9cddfd]/15 shadow-[0_14px_45px_-15px_rgba(156,221,253,0.22)]"
                    : "bg-slate-200/90 shadow-lg"
                }`}
              >
                {/* Continuously running border light beam */}
                <div
                  aria-hidden="true"
                  style={{
                    animationDelay: `${-idx * 1.15}s`,
                    background: dark
                      ? "conic-gradient(from 0deg, transparent 0deg, transparent 245deg, rgba(156, 221, 253, 0.25) 285deg, #8fd9fc 318deg, #ffffff 340deg, #a9e0fc 354deg, transparent 360deg)"
                      : "conic-gradient(from 0deg, transparent 0deg, transparent 250deg, rgba(56, 189, 248, 0.35) 295deg, #2563eb 330deg, #38bdf8 352deg, transparent 360deg)",
                  }}
                  className="pointer-events-none absolute left-1/2 top-1/2 w-[220%] aspect-square border-beam-spin z-0"
                />

                {/* Soft outer bloom following the running light */}
                <div
                  aria-hidden="true"
                  style={{
                    animationDelay: `${-idx * 1.15}s`,
                    background: dark
                      ? "conic-gradient(from 0deg, transparent 0deg, transparent 265deg, rgba(169, 224, 252, 0.7) 330deg, transparent 360deg)"
                      : "conic-gradient(from 0deg, transparent 0deg, transparent 270deg, rgba(37, 99, 235, 0.45) 330deg, transparent 360deg)",
                  }}
                  className="pointer-events-none absolute left-1/2 top-1/2 w-[220%] aspect-square border-beam-spin blur-[6px] opacity-80 z-0"
                />

                <div
                  style={{
                    clipPath: "polygon(0 0, calc(100% - 45px) 0, 100% 45px, 100% 100%, 0 100%)",
                  }}
                  className={`relative z-10 h-full rounded-[26.5px] p-5 sm:p-6 flex flex-col justify-between transition-colors duration-500 ${
                    dark ? "bg-gradient-to-br from-[#081520] via-[#050d14] to-[#030609]" : "bg-white"
                  }`}
                >
                  <div>
                    {/* Top Visual Banner Box */}
                    <div
                      className={`relative h-40 rounded-2xl overflow-hidden border mb-6 flex items-center justify-center ${
                        dark
                          ? `bg-gradient-to-br ${item.accent} border-white/10 bg-[#0b101d]`
                          : `bg-gradient-to-br ${item.accent} border-slate-200/80 bg-slate-900`
                      }`}
                    >
                      {/* Subtle grid pattern inside banner */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />

                      {/* Top Mini Header Strip inside preview */}
                      <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between text-[10px] tracking-widest uppercase text-slate-300/80 font-semibold">
                        <span className="truncate max-w-[72%]">{item.institution}</span>
                        <span className="w-7 h-7 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm flex items-center justify-center text-white/80 group-hover:bg-white/15 group-hover:scale-105 transition-all">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      {/* Large Centered Display Title inside Preview */}
                      <div className="relative z-10 text-center px-4">
                        <span className="text-2xl sm:text-3xl font-black italic tracking-wider uppercase text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
                          {item.shortCode}
                        </span>
                      </div>

                      {/* Bottom Location Bar inside Preview */}
                      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[10px] text-slate-300/75">
                        <span className="inline-flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 text-[#9cddfd] shrink-0" />
                          <span className="truncate">{item.location}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#a9e0fc] font-semibold shrink-0">
                          {renderCardIcon(item.iconType)}
                        </span>
                      </div>
                    </div>

                    {/* Eyebrow + Index Number Row */}
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-[0.2em] ${
                          dark ? "text-[#9cddfd]" : "text-sky-600"
                        }`}
                      >
                        {item.eyebrow}
                      </span>
                      <span
                        className={`text-3xl font-black italic leading-none select-none ${
                          dark ? "text-white/10" : "text-slate-900/10"
                        }`}
                      >
                        {item.index}
                      </span>
                    </div>

                    {/* Card Main Heading */}
                    <h3
                      className={`text-xl font-extrabold tracking-tight leading-snug mb-2 transition-colors ${
                        dark
                          ? "text-white group-hover:text-[#a9e0fc]"
                          : "text-slate-900 group-hover:text-blue-600"
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={`text-xs flex items-center gap-1.5 mb-5 ${
                        dark ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      <School className="w-3.5 h-3.5 shrink-0 opacity-75" />
                      <span>{item.institution}</span>
                    </p>

                    {/* Outlined Tag Pills */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border transition-colors ${
                            dark
                              ? "border-[#9cddfd]/25 text-slate-200 bg-[#9cddfd]/[0.04] group-hover:border-[#a9e0fc]/50"
                              : "border-slate-300 text-slate-700 bg-slate-50"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Pill Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <span
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-wider ${
                        dark
                          ? "border-[#9cddfd]/25 bg-[#9cddfd]/[0.05] text-slate-200"
                          : "border-slate-300 bg-slate-100 text-slate-800"
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#9cddfd]" />
                      <span>{item.duration}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-[#a9e0fc] to-[#8fd9fc] text-slate-950 shadow-md shadow-[#9cddfd]/25">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{item.status}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
