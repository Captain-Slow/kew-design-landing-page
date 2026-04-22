"use client";

import { useState, useEffect } from "react";
import { useSpring, animated } from "@react-spring/web";
import Link from "next/link";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "SERVICES", href: "#services" },
  { label: "ABOUT", href: "#about" },
  { label: "PORTFOLIO", href: "#portfolio" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navBg = useSpring({
    backgroundColor: scrolled
      ? "rgba(255, 255, 255, 0.97)"
      : "rgba(255, 255, 255, 0)",
    boxShadow: scrolled ? "0 1px 0 rgba(0,0,0,0.06)" : "0 0 0 rgba(0,0,0,0)",
    config: { tension: 280, friction: 40 },
  });

  const textCls = cn(
    "transition-colors duration-300",
    scrolled ? "text-charcoal" : "text-white",
  );

  return (
    <animated.nav
      style={navBg}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between px-6 md:px-12 py-5 max-w-[1440px] mx-auto">
        {/* Logo */}
        <Link
          href="/"
          className={cn(
            "font-display font-black text-lg tracking-[0.12em] uppercase",
            textCls,
          )}
        >
          KEW.DESIGN
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  "font-sans text-[11px] font-semibold tracking-[0.18em] hover:text-gold transition-colors",
                  textCls,
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className={cn(
            "hidden md:inline-flex items-center gap-2 font-sans text-[11px] font-semibold tracking-[0.18em] border px-5 py-2 transition-colors hover:border-gold hover:text-gold",
            scrolled
              ? "border-charcoal/30 text-charcoal"
              : "border-white/40 text-white",
          )}
        >
          ENQUIRE
        </a>

        {/* Mobile menu toggle */}
        <button
          className={cn("md:hidden flex flex-col gap-1.5", textCls)}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span
            className={cn(
              "block w-6 h-px transition-all",
              scrolled ? "bg-charcoal" : "bg-white",
              menuOpen && "rotate-45 translate-y-2",
            )}
          />
          <span
            className={cn(
              "block w-6 h-px transition-all",
              scrolled ? "bg-charcoal" : "bg-white",
              menuOpen && "opacity-0",
            )}
          />
          <span
            className={cn(
              "block w-6 h-px transition-all",
              scrolled ? "bg-charcoal" : "bg-white",
              menuOpen && "-rotate-45 -translate-y-2",
            )}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-divider px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-sans text-[12px] font-semibold tracking-[0.18em] text-charcoal hover:text-gold transition-colors uppercase"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-2 font-sans text-[11px] font-semibold tracking-[0.18em] border border-charcoal/30 text-charcoal px-5 py-2 w-fit hover:border-gold hover:text-gold transition-colors"
          >
            ENQUIRE
          </a>
        </div>
      )}
    </animated.nav>
  );
}
