"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Hammer, Search, ChevronDown, ArrowUpRight } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "Ask Community", href: "/ask-community" },
];

const utility = [
  { label: "Post A Project", href: "/post-a-project" },
  { label: "Send Proposals", href: "/send-proposals" },
  { label: "Apply Internship", href: "/apply-internship" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-navy/95 backdrop-blur-md shadow-card" : "bg-navy"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-300 to-amber-500 text-navy transition-transform duration-300 hover:rotate-12 hover:scale-110">
            <Hammer size={18} strokeWidth={2.4} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            FORGE<span className="text-amber-400">MARK</span>
          </span>
        </Link>

        <div className="hidden flex-1 max-w-md items-center gap-2 rounded-full bg-white/10 px-4 py-2 lg:flex">
          <Search size={16} className="text-white/50" />
          <input
            type="text"
            placeholder="Search Here"
            className="w-full bg-transparent text-sm text-white placeholder:text-white/50 focus:outline-none"
          />
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`flex items-center gap-1 rounded-full px-3 py-2 text-sm transition-colors hover:bg-white/10 hover:text-white ${
                  active ? "bg-white/10 text-white" : "text-white/80"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button className="rounded-full bg-amber-400 px-4 py-2 text-xs font-bold uppercase tracking-wide text-navy transition-transform hover:scale-105">
            Forgemark Awards
          </button>
          <button className="flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-2 text-sm text-white transition-colors hover:border-amber-400/60">
            Sign In <ChevronDown size={14} />
          </button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className="hidden border-t border-white/10 bg-navy-light/60 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 text-xs text-white/70 sm:px-8">
          {utility.map((u) => (
            <Link key={u.href} href={u.href} className="flex items-center gap-1.5 transition-colors hover:text-amber-400">
              <ArrowUpRight size={13} className="text-amber-400" /> {u.label}
            </Link>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-navy-light lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-sm text-white/85 hover:bg-white/10">
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-3 flex flex-col gap-1 border-t border-white/10 pt-3">
                {utility.map((u) => (
                  <Link key={u.href} href={u.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-xs font-semibold uppercase tracking-wide text-amber-400 hover:bg-white/10">
                    {u.label}
                  </Link>
                ))}
              </div>
              <Link href="/post-a-project" onClick={() => setOpen(false)} className="mt-3 rounded-full bg-amber-400 px-4 py-3 text-center text-sm font-bold text-navy">
                Post a Project
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
