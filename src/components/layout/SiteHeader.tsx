
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/content/site";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectionCount, setSelectionCount] = useState(0);
  const [activeSection, setActiveSection] = useState("glass");

  const navigation = [
    { label: "Glass", href: "#glass", activeId: "glass" },
    { label: "Gravel", href: "#gravel", activeId: "gravel" },
    { label: "Driftwood", href: "#driftwood", activeId: "driftwood" },
    { label: "Rocks", href: "#rocks", activeId: "rocks" },
    { label: "Detailing", href: "#detailing", activeId: "detailing" },
    { label: "Terrarium", href: "#selected-terrarium", activeId: "terrarium" },
  ];

  useEffect(() => {
    const updateCount = (event: Event) => {
      const count = (event as CustomEvent<number>).detail;
      if (typeof count === "number") setSelectionCount(count);
    };

    const updateSection = (event: Event) => {
      const section = (event as CustomEvent<string>).detail;
      if (typeof section === "string") setActiveSection(section);
    };

    window.addEventListener("sylva-terrarium-count", updateCount);
    window.addEventListener("sylva-terrarium-category", updateSection);

    return () => {
      window.removeEventListener("sylva-terrarium-count", updateCount);
      window.removeEventListener("sylva-terrarium-category", updateSection);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full bg-pitch-black/50 backdrop-blur-md border-b border-white/5 transition-all duration-300 ease-out ${
        isOpen ? "bg-pitch-black" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-17 flex items-center justify-between">
        <Link
          href="https://www.sylvaauris.in/"
          onClick={() => setIsOpen(false)}
          className="font-serif text-xl sm:text-2xl tracking-[0.18em] text-ivory hover:text-muted-gold transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-muted-gold"
        >
          {siteConfig.name}
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center space-x-8 lg:space-x-10"
        >
          {navigation.map((item) => {
            const isActive = activeSection === item.activeId;

            return (
              <a
                key={item.href}
                href={item.href}
                className={`font-sans text-xs uppercase tracking-[0.2em] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-muted-gold ${
                  isActive
                    ? "text-ivory"
                    : "text-muted-grey hover:text-ivory"
                }`}
              >
                {item.label}
                {item.activeId === "terrarium" && selectionCount > 0 && (
                  <span className="ml-2 text-muted-gold">
                    {selectionCount}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Navigation Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="md:hidden p-2 text-ivory hover:text-muted-gold transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-muted-gold"
        >
          {isOpen ? (
            <X className="w-5 h-5 stroke-[1.5]" />
          ) : (
            <Menu className="w-5 h-5 stroke-[1.5]" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="absolute top-full inset-x-0 z-50 md:hidden bg-black/85 backdrop-blur-xl border-t border-white/10 px-8 py-7 shadow-2xl"
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col gap-6"
          >
            {navigation.map((item) => {
              const isActive = activeSection === item.activeId;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`font-serif text-xl tracking-[0.12em] transition-colors duration-300 ${
                    isActive
                      ? "text-muted-gold"
                      : "text-ivory hover:text-muted-gold"
                  }`}
                >
                  {item.label}
                  {item.activeId === "terrarium" && selectionCount > 0 && (
                    <span className="ml-2 text-muted-gold">
                      {selectionCount}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
