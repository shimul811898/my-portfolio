"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Code2, SendHorizontal, Loader2 } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";
import { useTheme } from "@/components/ThemeProvider";
import toast from "@/lib/toast";

const emptySubscribe = () => () => {};

const Footer = () => {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const { theme } = useTheme();
  const dark = mounted ? theme === "dark" : true;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    location: "",
    budget: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success && data.emailSent) {
        toast.success(
          "Delivered to Gmail!",
          "Your message was sent directly to mahafuzur181163@gmail.com."
        );
        setFormData({
          name: "",
          email: "",
          location: "",
          budget: "",
          subject: "",
          message: "",
        });
      } else if (data.emailConfigured === false) {
        const mailSubject = encodeURIComponent(
          `[Portfolio Inquiry] ${formData.subject} — ${formData.name}`
        );
        const mailBody = encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\nLocation: ${formData.location || "N/A"}\nBudget: ${formData.budget}\n\nMessage:\n${formData.message}`
        );
        toast.info(
          "Opening Gmail Compose...",
          "Message saved. Complete delivery in your mail app."
        );
        window.location.href = `mailto:mahafuzur181163@gmail.com?subject=${mailSubject}&body=${mailBody}`;
      } else {
        toast.error("Failed to Send", data.error || "Please check all fields.");
      }
    } catch {
      toast.error("Network Error", "Could not submit the form right now.");
    } finally {
      setSubmitting(false);
    }
  };

  const contactItems = [
    {
      label: "Address:",
      value: "Gazipur, Dhaka, Bangladesh",
      icon: MapPin,
      href: null,
      featured: true,
    },
    {
      label: "My Email:",
      value: "mahafuzur181163@gmail.com",
      icon: Mail,
      href: "mailto:mahafuzur181163@gmail.com",
      featured: false,
    },
    {
      label: "GitHub:",
      value: "github.com/shimul811898",
      icon: Code2,
      href: "https://github.com/shimul811898",
      featured: false,
    },
  ];

  const socialLinks = [
    {
      icon: <FaFacebookF className="w-3.5 h-3.5" />,
      href: "https://www.facebook.com/shimul.islam.02",
      label: "Facebook",
      primary: true,
    },
    {
      icon: <FaInstagram className="w-3.5 h-3.5" />,
      href: "https://www.instagram.com/shimul._02?igsh=MTIwcTNvNXA2dzZiZA==",
      label: "Instagram",
      primary: false,
    },
    {
      icon: <FaLinkedinIn className="w-3.5 h-3.5" />,
      href: "https://www.linkedin.com/in/md-mahafuzur-rahman-shimul-493665406",
      label: "LinkedIn",
      primary: false,
    },
    {
      icon: <FaGithub className="w-3.5 h-3.5" />,
      href: "https://github.com/shimul811898",
      label: "GitHub",
      primary: false,
    },
  ];

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/#about" },
    { label: "Expertise", href: "/#expertise" },
    { label: "Education", href: "/#education" },
    { label: "Projects", href: "/#project" },
    { label: "GitHub", href: "/#github" },
    { label: "Contact", href: "/#contact" },
  ];

  const inputBaseClass = `w-full bg-transparent border-b py-2.5 text-sm outline-none transition-colors duration-300 ${
    dark
      ? "border-slate-700/80 text-white placeholder:text-slate-400 focus:border-[#a9e0fc]"
      : "border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-600"
  }`;

  return (
    <footer id="contact" className="relative mt-16 sm:mt-24">
      {/* Overlapping Floating Contact Card */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 -mb-20 sm:-mb-24">
        <div
          className={`rounded-2xl sm:rounded-3xl p-7 sm:p-10 lg:p-14 border transition-colors duration-500 ${
            dark
              ? "bg-[#081520] border-[#9cddfd]/20 shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
              : "bg-white border-slate-200/70 shadow-[0_24px_65px_-15px_rgba(15,23,42,0.12)]"
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Info + Contact Cards + Social Row */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2
                  className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                    dark ? "text-white" : "text-slate-900"
                  }`}
                >
                  Let&apos;s discuss your Project
                </h2>
                <p
                  className={`text-xs sm:text-sm leading-relaxed mt-3 max-w-sm ${
                    dark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  I&apos;m available for freelance projects, full-stack web apps,
                  and creative collaborations.
                </p>
              </div>

              {/* 3 Stacked Contact Items */}
              <div className="space-y-3 pt-1">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <div
                      className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
                        item.featured
                          ? dark
                            ? "bg-[#0c2030] border border-[#9cddfd]/25 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.5)]"
                            : "bg-white shadow-[0_14px_36px_-8px_rgba(15,23,42,0.1)] border border-slate-100"
                          : dark
                          ? "hover:bg-white/[0.03] border border-transparent"
                          : "hover:bg-slate-50/80 border border-transparent"
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          item.featured
                            ? dark
                              ? "bg-gradient-to-r from-[#a9e0fc] to-[#8fd9fc] text-slate-950 shadow-sm"
                              : "bg-blue-600 text-white shadow-sm"
                            : dark
                            ? "bg-[#9cddfd]/10 text-[#a9e0fc]"
                            : "bg-blue-50 text-blue-600"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`text-[11px] font-medium ${
                            dark ? "text-slate-400" : "text-slate-500"
                          }`}
                        >
                          {item.label}
                        </p>
                        <p
                          className={`text-xs sm:text-sm font-bold truncate mt-0.5 ${
                            dark ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );

                  if (!item.href) {
                    return <div key={item.label}>{content}</div>;
                  }

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="block"
                    >
                      {content}
                    </a>
                  );
                })}
              </div>

              {/* Social Icons Row */}
              <div className="flex items-center gap-2.5 pt-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`w-9 h-9 rounded-md flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 ${
                      social.primary
                        ? dark
                          ? "bg-gradient-to-r from-[#a9e0fc] to-[#8fd9fc] text-slate-950 shadow-md shadow-[#9cddfd]/20"
                          : "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                        : dark
                        ? "text-[#a9e0fc] hover:bg-[#9cddfd]/15"
                        : "text-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Right Column: Minimal Underline Form */}
            <div className="lg:col-span-7">
              <p
                className={`text-xs sm:text-sm leading-relaxed mb-6 ${
                  dark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Share your project details, timeline, or ideas below and I&apos;ll
                get back to you as soon as possible.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Name*"
                    className={inputBaseClass}
                  />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email*"
                    className={inputBaseClass}
                  />
                </div>

                <div>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Location"
                    className={inputBaseClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input
                    type="text"
                    name="budget"
                    required
                    value={formData.budget}
                    onChange={handleChange}
                    placeholder="Budget*"
                    className={inputBaseClass}
                  />
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Subject*"
                    className={inputBaseClass}
                  />
                </div>

                <div>
                  <textarea
                    name="message"
                    rows={2}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Message*"
                    className={`${inputBaseClass} resize-none`}
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 cursor-pointer ${
                      dark
                        ? "bg-gradient-to-r from-[#a9e0fc] to-[#8fd9fc] hover:from-[#bae6fd] hover:to-[#9cddfd] text-slate-950 shadow-md shadow-[#9cddfd]/20"
                        : "bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20"
                    }`}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit</span>
                        <SendHorizontal className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dark Slate Bar */}
      <div
        className={`relative z-10 pt-28 sm:pt-36 pb-10 sm:pb-12 border-t transition-colors duration-500 ${
          dark
            ? "bg-[#040a10] border-[#9cddfd]/15 text-slate-300"
            : "bg-[#2B384C] border-slate-700/40 text-slate-200"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group" aria-label="MRS Home">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center p-1.5 transition-transform duration-300 group-hover:scale-105 ${
                dark
                  ? "bg-gradient-to-r from-[#a9e0fc] to-[#8fd9fc]"
                  : "bg-blue-600"
              }`}
            >
              <Image
                src="/assest/fabicon.png"
                alt="MRS Logo"
                width={32}
                height={32}
                className={`w-full h-full object-contain ${
                  dark ? "brightness-0" : "brightness-0 invert"
                }`}
              />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              Shimul
            </span>
          </Link>

          {/* Horizontal Nav Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm"
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`transition-colors ${
                  dark
                    ? "text-slate-300 hover:text-[#a9e0fc]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-xs text-slate-400 text-center md:text-right">
            Copyright © 2026 Shimul.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
