"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaGithub, FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";
import { useTheme } from "@/components/ThemeProvider";

const emptySubscribe = () => () => {};

const Footer = () => {
    const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
    const { theme } = useTheme();
    const dark = mounted ? theme === "dark" : true;

    return (
        <footer className={`mx-auto relative overflow-hidden rounded-t-[32px] sm:rounded-t-[40px] md:rounded-t-[48px] border-t transition-colors duration-500
            ${dark
                ? "border-[#9cddfd]/20 bg-gradient-to-b from-[#081622] via-[#050d14] to-[#020407] text-slate-300"
                : "border-slate-200/60 bg-gradient-to-b from-slate-50 to-slate-100 text-slate-800"
            }`}>
            <div className={`absolute top-0 left-1/3 w-[350px] h-[350px] blur-[120px] rounded-full pointer-events-none ${dark ? "bg-[#9cddfd]/15" : "bg-cyan-300/20"}`} />

            <div className="relative px-6 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
                    {/* Brand Info */}
                    <div className="space-y-4 sm:space-y-5">
                        <Link href="/" className="inline-block group" aria-label="MRS Home">
                            <Image
                                src="/assest/fabicon.png"
                                alt="MRS Logo"
                                width={64}
                                height={64}
                                className="h-14 sm:h-16 w-auto object-contain brightness-0 dark:brightness-100 group-hover:scale-105 transition-transform duration-300"
                            />
                        </Link>
                        <p className="text-sm leading-relaxed max-w-sm">MERN Stack Developer building scalable web applications.</p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className={`font-bold mb-4 sm:mb-6 ${dark ? "text-white" : "text-slate-900"}`}>Quick Links</h3>
                        <ul className="space-y-2.5 sm:space-y-3 text-sm">
                            {["Home", "About", "Projects", "Contact"].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={item === "Home" ? "/" : `/#${item.toLowerCase()}`}
                                        className={`transition-colors inline-block ${dark ? "hover:text-[#a9e0fc]" : "hover:text-blue-600"}`}
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className={`font-bold mb-4 sm:mb-6 ${dark ? "text-white" : "text-slate-900"}`}>Services</h3>
                        <ul className="space-y-2.5 sm:space-y-3 text-sm">
                            {["Frontend", "Next.js", "UI/UX", "API Dev"].map((s) => (
                                <li key={s} className={`transition-colors cursor-default ${dark ? "hover:text-[#a9e0fc]" : "hover:text-blue-600"}`}>
                                    {s}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4 text-sm">
                        <h3 className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}>Contact</h3>
                        <p className={dark ? "text-slate-400" : "text-slate-600"}>Gazipur, Dhaka, Bangladesh</p>
                        <p className="break-all">
                            <a href="mailto:mahafuzur181163@gmail.com" className={`transition-colors ${dark ? "hover:text-[#a9e0fc]" : "hover:text-blue-600"}`}>
                                mahafuzur181163@gmail.com
                            </a>
                        </p>
                        <div>
                            <h4 className={`text-base font-bold mb-3 ${dark ? "text-white" : "text-slate-900"}`}>Social Link</h4>
                            <div className="flex flex-wrap gap-3 pt-1">
                                {[
                                    { icon: <FaGithub />, href: "https://github.com/shimul811898", label: "GitHub" },
                                    { icon: <FaLinkedinIn />, href: "https://linkedin.com", label: "LinkedIn" },
                                    { icon: <FaInstagram />, href: "https://instagram.com", label: "Instagram" },
                                    { icon: <FaFacebookF />, href: "https://www.facebook.com/shimul.islam.02", label: "Facebook" },
                                ].map((social, i) => (
                                    <a
                                        key={i}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                        className={`w-10 h-10 flex items-center justify-center rounded-xl border hover:-translate-y-1 transition-all duration-300 shadow-sm
                                            ${dark
                                                ? "border-[#9cddfd]/25 bg-[#081520]/80 text-slate-300 hover:bg-gradient-to-r hover:from-[#a9e0fc] hover:to-[#8fd9fc] hover:text-slate-950 hover:border-transparent"
                                                : "border-slate-200 bg-white text-slate-600 hover:bg-gradient-to-r hover:from-blue-600 hover:to-sky-500 hover:text-white hover:border-transparent"
                                            }`}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-6 sm:px-10 lg:px-16 pb-8">
                <div className={`pt-6 border-t flex flex-col sm:flex-row justify-between items-center gap-4 text-xs ${dark ? "border-[#9cddfd]/15 text-slate-400" : "border-slate-200 text-slate-400"}`}>
                    <p className="text-center sm:text-left">© 2026 Shimul.dev — All rights reserved.</p>

                    <div className="flex items-center gap-6 flex-wrap justify-center sm:justify-end w-full sm:w-auto">
                        <Link href="/#about" className={`cursor-pointer transition-colors ${dark ? "hover:text-[#a9e0fc]" : "hover:text-slate-600"}`}>
                            Privacy Policy
                        </Link>
                        <Link href="/#about" className={`cursor-pointer transition-colors ${dark ? "hover:text-[#a9e0fc]" : "hover:text-slate-600"}`}>
                            Terms
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
