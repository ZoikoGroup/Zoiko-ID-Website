"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  Menu as MenuIcon,
  MessageSquare,
  X,
} from "lucide-react";
import { menus, pricingLink, type Menu } from "./data";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import TopBar from "./TopBar";

const dropdown = {
  hidden: { opacity: 0, y: -10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.22, ease: "easeOut" } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15, ease: "easeIn" } },
} as const;

const navItem =
  "relative flex h-10 items-center gap-2.5 whitespace-nowrap rounded-lg px-3 text-base font-semibold transition-colors min-[87.5rem]:px-5";
const navItemOn =
  "bg-gradient-to-r from-[#a9f5f8] to-[#d3fdff] after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:bg-[#0b45b5] min-[87.5rem]:after:inset-x-5";

const contains = (menu: Menu, pathname: string) =>
  menu.groups.some((group) =>
    group.cols.flat().some((link) => link.href.split("#")[0] === pathname),
  );

export default function Navbar() {
  const [active, setActive] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const open = (label: string | null) => {
    clearTimeout(timer.current);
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
  // The open menu is highlighted; otherwise the section of the current page
  const highlighted =
    active ?? menus.find((menu) => contains(menu, pathname))?.label;

  return (
    <>
      <TopBar />
      <header
        ref={header}
        onClick={closeOnLink}
        onMouseEnter={() => clearTimeout(timer.current)}
        onMouseLeave={scheduleClose}
        onKeyDown={(e) => e.key === "Escape" && open(null)}
        className="sticky top-0 z-50 w-full bg-white font-manrope text-[#0a1428] shadow-[0_1px_0_rgba(10,20,40,0.08)]"
      >
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-4 px-5 xl:px-6">
          <div
            className="flex items-center xl:border-r xl:border-[#c3ccd9] xl:pr-6 min-[87.5rem]:pr-9"
            onMouseEnter={scheduleClose}
          >
            <Link href="/" aria-label="Zoiko iD home">
              <Image
                src="/zoiko-id-logo-footer.webp"
                alt="Zoiko iD"
                width={240}
                height={56}
                preload
                className="h-10 w-[172px] object-contain min-[87.5rem]:w-[190px]"
              />
            </Link>
          </div>

          <nav
            aria-label="Main"
            className="hidden flex-1 items-center justify-between xl:flex"
          >
            {menus.map((menu) => {
              const on = active === menu.label;
              return (
                <button
                  key={menu.label}
                  type="button"
                  aria-expanded={on}
                  onMouseEnter={() => open(menu.label)}
                  onClick={() => {
                    const touch = window.matchMedia("(hover: none)").matches;
                    open(on && touch ? null : menu.label);
                  }}
                  className={`${navItem} ${highlighted === menu.label ? navItemOn : ""}`}
                >
                  {menu.label}
                  <ChevronDown
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden
                    className={`transition-transform duration-200 ${on ? "rotate-180" : ""}`}
                  />
                </button>
              );
            })}
            <Link
              href={pricingLink.href}
              onMouseEnter={scheduleClose}
              className={`${navItem} ${!active && pathname === pricingLink.href ? navItemOn : "hover:text-[#0b45b5]"}`}
            >
              {pricingLink.label}
            </Link>
          </nav>

          <Link
            href="/talk-to-an-expert"
            onMouseEnter={scheduleClose}
            className="hidden h-10 items-center gap-2 whitespace-nowrap rounded-md bg-[#0ceef2] px-4 text-base font-bold text-[#04152b] transition-colors hover:bg-[#5ff6f8] xl:flex min-[87.5rem]:px-5"
          >
            <MessageSquare size={18} aria-hidden />
            Talk to an expert
            <ChevronRight size={16} strokeWidth={2.5} aria-hidden />
          </Link>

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
                className="absolute inset-x-0 top-0 flex justify-center px-6"
              >
                <div className="pointer-events-auto w-full max-w-[1180px] pt-2">
                  <MegaMenu menu={current} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
