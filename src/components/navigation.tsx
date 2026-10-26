"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "#skills", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
] as const;

export function Navigation() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isOpen]);

  return (
    <header className="site-header">
      <div className="page-shell flex min-h-21 items-center justify-between gap-5">
        <a href="#home" className="brand" aria-label="Aaron, back to top" onClick={() => setIsOpen(false)}>
          <span className="brand-mark" aria-hidden="true">a<span>.</span></span>
          <span>aaron<span className="text-accent">.</span>dev</span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          {links.map((link) => <a key={link.href} href={link.href} className="nav-link">{link.label}</a>)}
        </nav>
        <a href="#contact" className="header-cta hidden md:inline-flex">Let’s talk <ArrowUpRight size={16} aria-hidden="true" /></a>
        <button ref={toggleRef} type="button" className="menu-toggle md:hidden" aria-label={isOpen ? "Close navigation" : "Open navigation"} aria-expanded={isOpen} aria-controls="mobile-navigation" onClick={() => setIsOpen((open) => !open)}>
          {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!isOpen} className="mobile-navigation md:hidden">
        {links.map((link) => <a key={link.href} href={link.href} onClick={() => setIsOpen(false)}>{link.label}<ArrowUpRight size={16} aria-hidden="true" /></a>)}
      </nav>
    </header>
  );
}
