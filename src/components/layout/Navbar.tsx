"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    if (!isMenuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border-light)] bg-white/90 backdrop-blur-xl">
      <div className="az-container">
        <nav className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            aria-label="AZ Scale Digital AI Studio home"
            className="group relative flex h-12 w-[210px] shrink-0 items-center overflow-hidden rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--az-blue)] focus-visible:ring-offset-2"
          >
            <Image
              src="/brand/logo.png"
              alt="AZ Scale Digital Marketing"
              width={420}
              height={140}
              priority
              className="h-full w-full object-contain object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative py-2 text-sm font-medium text-[var(--az-navy)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:text-[var(--az-blue)] focus-visible:-translate-y-0.5 focus-visible:text-[var(--az-blue)] focus-visible:outline-none"
              >
                <span className="relative">
                  {item.label}

                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-[var(--az-blue)] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </span>
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Button
              href={siteConfig.cta.href}
              variant="accent"
            >
              {siteConfig.cta.label}

              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
              >
                →
              </span>
            </Button>
          </div>

          {/* Mobile menu trigger */}
          <button
            type="button"
            aria-label={
              isMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-blue)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--background-soft)] hover:shadow-[0_8px_20px_rgba(0,27,68,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--az-blue)] lg:hidden"
          >
            <span className="relative flex h-5 w-5 items-center justify-center">
              <span
                className={`absolute h-px w-5 bg-[var(--az-navy)] transition-transform duration-300 ${
                  isMenuOpen
                    ? "rotate-45"
                    : "-translate-y-1.5"
                }`}
              />

              <span
                className={`absolute h-px w-5 bg-[var(--az-navy)] transition-transform duration-300 ${
                  isMenuOpen
                    ? "-rotate-45"
                    : "translate-y-1.5"
                }`}
              />
            </span>
          </button>
        </nav>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`fixed inset-0 z-40 bg-white transition-all duration-500 lg:hidden ${
          isMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div
          className={`az-container flex h-full flex-col pt-32 transition-transform duration-500 ${
            isMenuOpen
              ? "translate-y-0"
              : "-translate-y-5"
          }`}
        >
          {/* Navigation links */}
          <div className="flex flex-col">
            {siteConfig.navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                tabIndex={isMenuOpen ? 0 : -1}
                className="group relative border-b border-[var(--border-light)] py-5 text-3xl font-bold tracking-[-0.04em] text-[var(--az-navy)] transition-all duration-300 hover:-translate-y-0.5 hover:text-[var(--az-blue)] focus-visible:-translate-y-0.5 focus-visible:text-[var(--az-blue)] focus-visible:outline-none"
                style={{
                  transitionDelay: isMenuOpen
                    ? `${index * 50}ms`
                    : "0ms",
                }}
              >
                <span className="relative inline-block">
                  {item.label}

                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-[var(--az-blue)] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </span>
              </Link>
            ))}
          </div>

          {/* Mobile CTA */}
          <div className="mt-8">
            <Button
              href={siteConfig.cta.href}
              variant="accent"
              onClick={closeMenu}
              className="w-full justify-center"
            >
              {siteConfig.cta.label}

              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
              >
                →
              </span>
            </Button>
          </div>

          {/* Mobile footer */}
          <div className="mt-auto border-t border-[var(--border-light)] py-7">
            <div className="flex flex-col gap-3">
              <span className="text-[9px] font-bold tracking-[0.16em] text-[var(--text-muted)]">
                AZ SCALE DIGITAL AI STUDIO
              </span>

              <a
                href="tel:+923321953849"
                className="text-sm font-semibold text-[var(--az-navy)] transition-colors duration-300 hover:text-[var(--az-blue)]"
              >
                +92 332 1953849
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}