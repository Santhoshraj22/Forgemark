import Link from "next/link";
import { Hammer, Facebook, Twitter, Youtube, Instagram, Linkedin, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

const platform = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "Ask community", href: "/ask-community" },
];
const company = [
  { label: "Post a project", href: "/post-a-project" },
  { label: "Send proposals", href: "/send-proposals" },
  { label: "Apply internship", href: "/apply-internship" },
  { label: "FAQ", href: "/how-it-works" },
];
const socials = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors duration-300 hover:text-amber-400"
    >
      <span className="relative">
        {label}
        <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-amber-400 transition-all duration-300 ease-out group-hover:w-full" />
      </span>
      <ArrowUpRight size={12} className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy-dark">
      <div className="pointer-events-none absolute -left-24 -top-24 -z-0 h-72 w-72 rounded-full bg-amber-400/5 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -right-24 bottom-0 -z-0 h-72 w-72 rounded-full bg-blue-500/5 blur-3xl animate-blob [animation-delay:4s]" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="group flex items-center gap-2.5 w-fit">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-300 to-amber-500 text-navy transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                <Hammer size={18} strokeWidth={2.4} />
              </span>
              <span className="font-display text-lg font-bold text-white">FORGE<span className="text-amber-400">MARK</span></span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              A premier platform connecting homeowners with certified, skilled tradespeople across the country.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-amber-400/60 hover:bg-amber-400/10 hover:text-amber-400 hover:shadow-glow"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Platform</h3>
            <ul className="mt-4 space-y-3">
              {platform.map((item) => (
                <li key={item.label} className="transition-transform duration-300 hover:translate-x-1">
                  <FooterLink href={item.href} label={item.label} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Company</h3>
            <ul className="mt-4 space-y-3">
              {company.map((item) => (
                <li key={item.label} className="transition-transform duration-300 hover:translate-x-1">
                  <FooterLink href={item.href} label={item.label} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li className="group flex items-start gap-2.5 transition-colors duration-300 hover:text-white">
                <MapPin size={15} className="mt-0.5 shrink-0 text-amber-400 transition-transform duration-300 group-hover:scale-125" />
                1 De La Warr Way, Cambourne, Cambridge CB23 6DX
              </li>
              <li className="group flex items-center gap-2.5 transition-colors duration-300 hover:text-white">
                <Phone size={15} className="shrink-0 text-amber-400 transition-transform duration-300 group-hover:scale-125" />
                +44 208 004 3345
              </li>
              <li className="group flex items-center gap-2.5 transition-colors duration-300 hover:text-white">
                <Mail size={15} className="shrink-0 text-amber-400 transition-transform duration-300 group-hover:scale-125" />
                hello@forgemark.co
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Forgemark. All rights reserved.</p>
          <div className="flex gap-6">
            {["Terms", "Privacy", "Sitemap"].map((label) => (
              <a key={label} href="#" className="group relative transition-colors hover:text-white">
                {label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-amber-400 transition-all duration-300 ease-out group-hover:w-full" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
