"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Camera, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const links = [
  { label: "Home", href: "/" },
  { label: "Results", href: "/results" },
  { label: "Predictions", href: "/predictions" },
  { label: "Statistics", href: "/statistics" },
  { label: "History", href: "/history" },
  { label: "About", href: "/about" },
];

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" aria-label="FOOT.ORACLE home" className="group flex items-center gap-2.5">
      <span className="grid h-8 w-8 place-items-center rounded-[2px] border border-[var(--green)]/40 bg-[var(--green)]/10 text-[11px] font-black text-[var(--green)] transition group-hover:bg-[var(--green)] group-hover:text-[var(--ink)]">
        FO
      </span>
      <span className={`${compact ? "text-[14px]" : "text-[15px]"} font-black tracking-[-0.04em]`}>
        FOOT<span className="text-[var(--gold)]">.</span>ORACLE
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-40 border-b transition-all ${scrolled ? "border-white/10 bg-[var(--ink)]/95 backdrop-blur-md" : "border-transparent bg-[var(--ink)]/70"}`}>
        <div className="container-shell flex h-[68px] items-center justify-between">
          <Wordmark />
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <Link key={link.label} href={link.href} className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#b9c2bd] transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <a href={siteConfig.instagram} target="_blank" rel="noreferrer" aria-label="Follow FOOT.ORACLE on Instagram" className="grid h-11 w-11 place-items-center border border-white/10 transition hover:border-[var(--green)]/50 hover:text-[var(--green)]">
              <Camera size={17} />
            </a>
            <Link href="/predictions" className="flex h-11 items-center bg-[var(--green)] px-5 text-[12px] font-black uppercase tracking-[0.12em] text-[var(--ink)] transition hover:bg-white">
              Explore Predictions
            </Link>
          </div>
          <button ref={menuButtonRef} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-controls="mobile-navigation" aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center border border-white/10 lg:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
      {open && (
        <div id="mobile-navigation" className="fixed inset-0 z-30 bg-[var(--ink)] px-4 pt-[92px] lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col border-t border-white/10">
            {links.map((link, index) => (
              <Link key={link.label} href={link.href} onClick={() => setOpen(false)} className="flex h-[64px] items-center justify-between border-b border-white/10 text-lg font-bold">
                <span>{link.label}</span><span className="text-[11px] text-[var(--muted)]">0{index + 1}</span>
              </Link>
            ))}
          </nav>
          <a href={siteConfig.instagram} target="_blank" rel="noreferrer" className="mt-6 flex h-12 items-center justify-center gap-2 border border-white/15 text-sm font-bold">
            <Camera size={17} /> @foot.oracle
          </a>
        </div>
      )}
    </>
  );
}
