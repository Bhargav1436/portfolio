"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, profile } from "@/lib/data";
import Logo from "./Logo";

export default function Navbar() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{ y: visible ? 0 : -96, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-border bg-surface/95 py-3.5 shadow-sm backdrop-blur-md"
      style={{ pointerEvents: visible ? "auto" : "none" }}
    >
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-6 lg:px-10">
        <Logo />
        <ul className="hidden items-center gap-7 lg:flex">
          <li><a href="#top" className="text-sm font-semibold text-brand border-b-2 border-brand pb-0.5">Home</a></li>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm font-medium text-text-secondary transition-colors hover:text-brand">{link.label}</a>
            </li>
          ))}
        </ul>
        <a href={profile.resumeHref} download className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-80 lg:flex">
          <Download className="h-3.5 w-3.5" /> Resume
        </a>
        <button type="button" aria-label="Toggle menu" onClick={() => setOpen(v => !v)} className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong text-text-primary cursor-pointer lg:hidden">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden border-t border-border bg-surface lg:hidden">
            <ul className="flex flex-col gap-1 px-6 py-4">
              <li><a href="#top" onClick={() => setOpen(false)} className="block py-2.5 text-sm font-semibold text-brand">Home</a></li>
              {navLinks.map((link) => (
                <li key={link.href}><a href={link.href} onClick={() => setOpen(false)} className="block py-2.5 text-sm text-text-secondary hover:text-brand">{link.label}</a></li>
              ))}
              <li className="pt-2">
                <a href={profile.resumeHref} download className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white">
                  <Download className="h-3.5 w-3.5" /> Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
