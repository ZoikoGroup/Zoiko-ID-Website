"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { menus } from "./data";

const collapse = {
  hidden: { height: 0, opacity: 0 },
  show: { height: "auto", opacity: 1 },
} as const;

export default function MobileMenu() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-[#dde4ee] bg-white px-5 pb-6">
      {menus.map((menu) => (
        <div key={menu.label} className="border-b border-[#dde4ee]">
          <button
            type="button"
            aria-expanded={open === menu.label}
            onClick={() => setOpen(open === menu.label ? null : menu.label)}
            className="flex w-full items-center justify-between py-3.5 text-base font-medium"
          >
            {menu.label}
            <ChevronDown
              size={18}
              className={open === menu.label ? "rotate-180" : ""}
            />
          </button>
          <AnimatePresence initial={false}>
            {open === menu.label && (
              <motion.div
                variants={collapse}
                initial="hidden"
                animate="show"
                exit="hidden"
                className="overflow-hidden"
              >
                {menu.groups.map((group) => (
                  <div key={group.heading} className="pb-3">
                    <p className="py-1 text-[13px] font-medium text-[#0b6794]">
                      {group.heading}
                    </p>
                    {group.cols.flat().map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        className={`block py-1.5 text-sm ${link.accent ? "font-semibold text-[#1d5fe0]" : "text-[#0e1b36]"}`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                ))}
                {menu.footer?.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="block pb-3 text-sm font-semibold text-[#1d5fe0]"
                  >
                    {link.label}
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
      <Link href="/documentation" className="block py-3">
        Docs
      </Link>
      <Link href="#" className="block py-3">
        Sign in
      </Link>
      <Link
        href="/talk-to-an-expert"
        className="mt-2 block rounded-lg bg-[#2563eb] py-3 text-center font-semibold text-white"
      >
        Talk to an expert
      </Link>
    </div>
  );
}
