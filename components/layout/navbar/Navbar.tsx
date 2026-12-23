"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu as MenuIcon, X } from "lucide-react";
import { menus } from "./data";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";

const dropdown = {
  hidden: { opacity: 0, y: -10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.22, ease: "easeOut" } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15, ease: "easeIn" } },
} as const;

const textLink = "whitespace-nowrap transition-colors hover:text-[#2563eb]";

export default function Navbar() {
  const [active, setActive] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [anchor, setAnchor] = useState(0);
  const header = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const open = (label: string | null, el?: HTMLElement) => {
    clearTimeout(timer.current);
    if (el) {
      const box = el.getBoundingClientRect();
      setAnchor(box.left + box.width / 2);
    }
    setActive(label);
  };

  const scheduleClose = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(null), 150);
  };

  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setActive(null);
    };
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      clearTimeout(timer.current);
    };
  }, []);

  const closeOnLink = (e: MouseEvent) => {
    if (!(e.target as Element).closest("a")) return;
    open(null);
    setMobile(false);
  };

  const current = menus.find((menu) => menu.label === active);
  const small = !!current && current.width < 600;

  return (
    <header
      ref={header}
      onClick={closeOnLink}
      onMouseEnter={() => clearTimeout(timer.current)}
      onMouseLeave={scheduleClose}
      onKeyDown={(e) => e.key === "Escape" && open(null)}
      className="sticky top-0 z-50 w-full bg-white font-manrope text-[#0e1b36]"
    >
      <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-5 xl:px-6 min-[1500px]:px-0">
        <Link href="/" aria-label="Zoiko ID home" onMouseEnter={scheduleClose}>
          <Image
            src="/zoiko-id-logo.webp"
            alt="Zoiko ID"
            width={137}
            height={32}
            priority
            className="h-8 w-[137px] object-contain"
          />
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-5 xl:flex min-[1440px]:gap-7 min-[1600px]:gap-9"
        >
          {menus.map((menu) => {
            const on = active === menu.label;
            return (
              <button
                key={menu.label}
                type="button"
                aria-expanded={on}
                onMouseEnter={(e) => open(menu.label, e.currentTarget)}
                onClick={(e) => {
                  const touch = window.matchMedia("(hover: none)").matches;
                  open(on && touch ? null : menu.label, e.currentTarget);
                }}
                className={`flex h-20 items-center gap-2.5 whitespace-nowrap text-base font-medium transition-colors hover:text-[#2563eb] ${on ? "text-[#2563eb]" : ""}`}
              >
                <span className={on ? "font-bold" : ""}>{menu.label}</span>
                <ChevronDown
                  size={16}
                  strokeWidth={1.5}
                  className={`transition-transform duration-200 ${on ? "rotate-180" : ""}`}
                />
              </button>
            );
          })}
        </nav>

        <div
          className="hidden items-center gap-4 text-base font-medium xl:flex"
          onMouseEnter={scheduleClose}
        >
          <Link href="/documentation" className={textLink}>
            Docs
          </Link>
          <Link href="#" className={textLink}>
            Sign in
          </Link>
          <Link
            href="/talk-to-an-expert"
            className="ml-1 flex h-12 items-center whitespace-nowrap rounded-lg bg-gradient-to-br from-[#2a6cf0] to-[#1d4ed8] px-6 font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.30)] hover:opacity-90"
          >
            Talk to an expert
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
          className="p-2 xl:hidden"
        >
          {mobile ? <X /> : <MenuIcon />}
        </button>
      </div>

      {mobile && (
        <div className="absolute inset-x-0 top-full shadow-lg xl:hidden">
          <MobileMenu />
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-0 top-full hidden xl:block">
        <AnimatePresence>
          {current && (
            <motion.div
              key={current.label}
              variants={dropdown}
              initial="hidden"
              animate="show"
              exit="exit"
              className={`absolute top-0 ${small ? "" : "inset-x-0 flex justify-center px-6"}`}
              style={small ? { left: anchor - current.width / 2 } : undefined}
            >
              <div
                className="pointer-events-auto w-full pt-2"
                style={{
                  maxWidth: current.width,
                  minWidth: small ? current.width : undefined,
                }}
              >
                <MegaMenu menu={current} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
