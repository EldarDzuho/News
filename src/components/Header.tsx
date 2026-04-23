"use client";

import { useState } from "react";
import Link from "next/link";
import { useFontSize } from "@/context/FontSizeContext";

const navLinks = [
  { label: "Početna", href: "/" },
  { label: "Svijet", href: "/kategorija/svijet" },
  { label: "Balkan", href: "/kategorija/balkan" },
  { label: "Ekonomija", href: "/kategorija/ekonomija" },
  { label: "Tehnologija", href: "/kategorija/tehnologija" },
  { label: "Sport", href: "/kategorija/sport" },
];

export default function Header() {
  const { fontSize, increase, decrease } = useFontSize();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl sm:text-3xl font-extrabold text-primary">
              Vijesti
            </span>
            <span className="hidden sm:inline text-sm text-text-secondary">
              | Informativni portal
            </span>
          </Link>

          {/* Desktop search + font controls */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pretraži vijesti..."
                aria-label="Pretraži vijesti"
                className="w-56 xl:w-72 rounded-lg border border-border bg-bg-gray px-4 py-2 text-base text-text placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
              />
              <svg
                className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary/50 pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
                />
              </svg>
            </div>

            {/* Font size controls */}
            <div
              className="flex items-center gap-1 border border-border rounded-lg overflow-hidden"
              role="group"
              aria-label="Podesi veličinu teksta"
            >
              <button
                onClick={decrease}
                disabled={fontSize <= 16}
                aria-label="Smanji tekst"
                className="px-3 py-2 text-sm font-bold text-text-secondary hover:bg-bg-gray disabled:opacity-30 transition"
              >
                A-
              </button>
              <span className="px-2 py-2 text-sm text-text-secondary border-x border-border">
                {fontSize}px
              </span>
              <button
                onClick={increase}
                disabled={fontSize >= 28}
                aria-label="Povećaj tekst"
                className="px-3 py-2 text-sm font-bold text-text-secondary hover:bg-bg-gray disabled:opacity-30 transition"
              >
                A+
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Zatvori meni" : "Otvori meni"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-lg text-text-secondary hover:bg-bg-gray transition"
          >
            {mobileMenuOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop navigation */}
        <nav className="hidden lg:block border-t border-border" aria-label="Glavna navigacija">
          <ul className="flex items-center gap-1 py-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="px-4 py-2 rounded-lg text-base font-medium text-text-secondary hover:text-primary hover:bg-primary/5 transition"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-white">
          <div className="px-4 py-4 space-y-3">
            {/* Mobile search */}
            <div className="relative">
              <input
                type="search"
                placeholder="Pretraži vijesti..."
                aria-label="Pretraži vijesti"
                className="w-full rounded-lg border border-border bg-bg-gray px-4 py-3 text-base text-text placeholder:text-text-secondary/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
              />
            </div>

            {/* Mobile nav links */}
            <nav aria-label="Mobilna navigacija">
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 rounded-lg text-lg font-medium text-text-secondary hover:text-primary hover:bg-primary/5 transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Mobile font controls */}
            <div
              className="flex items-center justify-center gap-1 border border-border rounded-lg overflow-hidden"
              role="group"
              aria-label="Podesi veličinu teksta"
            >
              <button
                onClick={decrease}
                disabled={fontSize <= 16}
                aria-label="Smanji tekst"
                className="flex-1 px-3 py-3 text-base font-bold text-text-secondary hover:bg-bg-gray disabled:opacity-30 transition"
              >
                A-
              </button>
              <span className="px-4 py-3 text-base text-text-secondary border-x border-border">
                {fontSize}px
              </span>
              <button
                onClick={increase}
                disabled={fontSize >= 28}
                aria-label="Povećaj tekst"
                className="flex-1 px-3 py-3 text-base font-bold text-text-secondary hover:bg-bg-gray disabled:opacity-30 transition"
              >
                A+
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
