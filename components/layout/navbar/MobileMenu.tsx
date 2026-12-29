"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { menus, pricingLink, utilityLinks } from "./data";

const collapse = {
  hidden: { height: 0, opacity: 0 },
  show: { height: "auto", opacity: 1 },
} as const;

export default function MobileMenu() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-[#dde4ee] bg-white px-5 pb-6">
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
      <Link
        href={pricingLink.href}
        className="block border-b border-[#dde4ee] py-3.5 text-base font-medium"
      >
        {pricingLink.label}
      </Link>
      <div className="grid grid-cols-2 gap-x-4 py-2 text-sm">
        {Object.values(utilityLinks).map((link) => (
          <Link key={link.label} href={link.href} className="py-2.5">
            {link.label}
          </Link>
        ))}
      </div>
      <Link
        href="/talk-to-an-expert"
        className="mt-2 block rounded-lg bg-[#0ceef2] py-3 text-center font-bold text-[#04152b]"
      >
        Talk to an expert
      </Link>
    </div>
  );
}
