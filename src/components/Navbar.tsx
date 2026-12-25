"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", path: "/", ariaLabel: "Home" },
  { name: "Services", path: "/services", ariaLabel: "Services menu" },
  { name: "Portfolio", path: "/portfolio", ariaLabel: "Portfolio" },
  { name: "Contact", path: "/contact", ariaLabel: "Contact" },
] as const;

const serviceSubLinks = [
  {
    name: "Hardware Infrastructure",
    path: "/services/hardware",
    code: "01 // HARDWARE",
    ariaLabel: "Hardware Infrastructure services",
  },
  {
    name: "Software Solutions",
    path: "/services/software",
    code: "02 // SOFTWARE",
    ariaLabel: "Software Solutions services",
  },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const dropdownId = useId();
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownContainerRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const activeTab =
    pathname.startsWith("/services")
      ? "Services"
      : (navLinks.find((link) => link.path === pathname)?.name ?? navLinks[0].name);

  const clearCloseTimer = useCallback(() => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const closeDropdown = useCallback(
    (restoreFocus = false) => {
      clearCloseTimer();
      setServicesOpen(false);
      if (restoreFocus) {
        triggerRef.current?.focus();
      }
    },
    [clearCloseTimer],
  );

  useEffect(() => {
    if (!servicesOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!dropdownContainerRef.current?.contains(event.target as Node)) {
        closeDropdown(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDropdown(true);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeDropdown, servicesOpen]);

  useEffect(() => {
    return () => {
      clearCloseTimer();
    };
  }, [clearCloseTimer]);

  const handleContainerBlur = (event: React.FocusEvent<HTMLLIElement>) => {
    if (event.relatedTarget && !dropdownContainerRef.current?.contains(event.relatedTarget as Node)) {
      closeDropdown(false);
    }
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLLIElement>) => {
    if (event.pointerType === "touch") {
      return;
    }
    clearCloseTimer();
    setServicesOpen(true);
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLLIElement>) => {
    if (event.pointerType === "touch") {
      return;
    }
    clearCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 120);
  };

  return (
    <MotionConfig reducedMotion="user">
      <header className="fixed inset-x-0 top-6 z-50 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className="rounded-full border border-zinc-700 bg-zinc-900/40 px-2 py-2 shadow-xl backdrop-blur-md"
      >
        <ul className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {navLinks.map((link) => {
            const isActive = activeTab === link.name;

            if (link.name === "Services") {
              return (
                <li
                  key={link.name}
                  ref={dropdownContainerRef}
                  className="relative"
                  onPointerEnter={handlePointerEnter}
                  onPointerLeave={handlePointerLeave}
                  onBlur={handleContainerBlur}
                >
                  <button
                    ref={triggerRef}
                    type="button"
                    aria-label={link.ariaLabel}
                    aria-expanded={servicesOpen}
                    aria-controls={dropdownId}
                    onClick={() => {
                      clearCloseTimer();
                      setServicesOpen((open) => !open);
                    }}
                    className="relative inline-flex cursor-pointer items-center gap-1.5 overflow-hidden rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-2 sm:px-6"
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-nav-bg"
                        className="absolute inset-0 rounded-full border border-zinc-600 bg-zinc-800/80 shadow-sm backdrop-blur-xl"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span
                      className={`relative z-10 inline-flex items-center gap-1.5 ${
                        isActive || servicesOpen ? "text-zinc-100" : "text-zinc-400 hover:text-zinc-100"
                      }`}
                    >
                      <span>{link.name}</span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        fill="none"
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180 text-emerald-400" : ""}`}
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m4 6 4 4 4-4" />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        id={dropdownId}
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.14, ease: "easeOut" }}
                        className="absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-2.5"
                      >
                        <ul className="space-y-1 rounded-2xl border border-zinc-700/90 bg-zinc-900/95 p-1.5 shadow-2xl backdrop-blur-xl">
                          {serviceSubLinks.map((subLink) => {
                            const isSubActive = pathname === subLink.path;

                            return (
                              <li key={subLink.path}>
                                <Link
                                  href={subLink.path}
                                  aria-label={subLink.ariaLabel}
                                  aria-current={isSubActive ? "page" : undefined}
                                  onClick={() => closeDropdown(false)}
                                  className={`flex flex-col rounded-xl px-3.5 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-2 ${
                                    isSubActive
                                      ? "bg-zinc-800/90 text-zinc-100"
                                      : "text-zinc-300 hover:bg-zinc-800/70 hover:text-zinc-100"
                                  }`}
                                >
                                  <span className="font-mono text-[10px] tracking-[0.2em] text-emerald-400/90">
                                    {subLink.code}
                                  </span>
                                  <span className="mt-0.5 text-sm font-medium">{subLink.name}</span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            }

            return (
              <li key={link.name} className="relative">
                <Link
                  href={link.path}
                  aria-label={link.ariaLabel}
                  aria-current={isActive ? "page" : undefined}
                  className="relative inline-flex overflow-hidden rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-2 sm:px-6"
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-bg"
                      className="absolute inset-0 rounded-full border border-zinc-600 bg-zinc-800/80 shadow-sm backdrop-blur-xl"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      isActive ? "text-zinc-100" : "text-zinc-400 hover:text-zinc-100"
                    }`}
                  >
                    {link.name}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
    </MotionConfig>
  );
}
