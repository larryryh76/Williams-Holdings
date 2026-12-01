"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation, siteConfig } from "@/lib/site";
import { services } from "@/lib/services";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const previousActive = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        return;
      }

      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousActive?.focus();
    };
  }, [open, close]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500",
          scrolled
            ? "border-b border-forest-950/10 bg-cream-100/90 shadow-[0_14px_40px_-30px_rgba(15,35,22,0.45)] backdrop-blur-xl"
            : "border-b border-transparent bg-cream-100/55 backdrop-blur-md",
        )}
      >
        <div className="page-shell flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
          <Logo />

          <nav
            className="hidden items-center gap-9 lg:flex"
            aria-label="Primary navigation"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "nav-link text-[13px] font-semibold text-ink transition-colors hover:text-forest-800",
                  isActive(item.href) && "text-forest-800",
                )}
                data-active={isActive(item.href)}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
                {item.href === "/services" ? (
                  <span className="ml-1.5 align-super text-[8px] tracking-[0.1em] text-forest-600">
                    08
                  </span>
                ) : null}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              href="/contact"
              size="sm"
              className="hidden lg:inline-flex"
              withArrow
            >
              Start a conversation
            </Button>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-forest-950/15 text-ink transition-colors duration-300 hover:border-forest-950 hover:bg-forest-950 hover:text-cream-50 lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            className="fixed inset-0 z-[70] overflow-y-auto bg-forest-950 text-cream-100"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            ref={panelRef}
          >
            <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
            <div className="pointer-events-none absolute -right-32 top-1/3 h-[28rem] w-[28rem] rounded-full border border-cream-100/10" />
            <div className="pointer-events-none absolute -right-24 top-1/3 h-[22rem] w-[22rem] rounded-full border border-cream-100/[0.07]" />

            <div className="page-shell relative z-[1] flex min-h-full flex-col pb-8 pt-5">
              <div className="flex items-center justify-between">
                <Logo inverse href="/" onClick={close} />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={close}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/25 text-cream-100 transition-colors duration-300 hover:bg-cream-100 hover:text-forest-950"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" strokeWidth={1.6} />
                </button>
              </div>

              <div className="mt-12 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-sage-400">
                  Navigate
                </p>
                <nav aria-label="Mobile primary navigation" className="mt-4">
                  <ul>
                    {navigation.map((item, index) => (
                      <motion.li
                        key={item.href}
                        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.08 + index * 0.07,
                          duration: 0.6,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="border-b border-cream-100/10"
                      >
                        <Link
                          href={item.href}
                          onClick={close}
                          className="group flex items-center justify-between py-4"
                        >
                          <span className="flex items-baseline gap-4">
                            <span className="font-serif text-sm italic text-sage-500">
                              0{index + 1}
                            </span>
                            <span className="text-[2rem] font-medium leading-none tracking-[-0.03em] sm:text-[2.5rem]">
                              {item.label}
                            </span>
                          </span>
                          <ArrowUpRight
                            className="h-5 w-5 text-sage-400 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cream-50"
                            strokeWidth={1.4}
                          />
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.34, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-10"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-sage-400">
                    Our services
                  </p>
                  <ul className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                    {services.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          onClick={close}
                          className="flex items-center justify-between border-b border-cream-100/[0.08] py-3 text-[13px] text-cream-100/75 transition-colors hover:text-cream-50"
                        >
                          <span>{service.shortTitle}</span>
                          <span className="font-serif text-xs italic text-sage-500">
                            {service.number}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.46, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 flex flex-col gap-4 border-t border-cream-100/10 pt-6"
              >
                <Button href="/contact" variant="light" onClick={close}>
                  Start a conversation
                </Button>
                <p className="text-center text-[10px] uppercase tracking-[0.22em] text-sage-400/80">
                  {siteConfig.name} · A multi-sector group
                </p>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
