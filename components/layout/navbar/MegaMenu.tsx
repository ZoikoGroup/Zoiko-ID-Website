import Link from "next/link";
import { Inter } from "next/font/google";
import { ArrowRight } from "lucide-react";
import type { Menu } from "./data";

const inter = Inter({ subsets: ["latin"] });

export default function MegaMenu({ menu }: { menu: Menu }) {
  const small = menu.width < 600;

  return (
    <div
      className={`${inter.className} max-h-[calc(100dvh-90px)] overflow-y-auto rounded-2xl bg-white shadow-[0_20px_48px_rgba(0,0,0,0.18)]`}
    >
      <div
        className={`flex gap-6 px-10 pt-6 ${small ? "min-h-[240px] pb-6" : "pb-[34px]"}`}
      >
        {menu.groups.map((group) => (
          <div
            key={group.heading}
            className="min-w-0"
            style={{ flex: `${group.cols.length} 1 0%` }}
          >
            <p className="border-b border-[#dde4ee] pb-3 text-[13px] font-medium leading-[18px] text-[#0b6794]">
              {group.heading}
            </p>
            <div className="mt-4 flex gap-6">
              {group.cols.map((links, index) => (
                <ul
                  key={index}
                  className={`flex min-w-0 flex-1 flex-col gap-[22px] ${group.indent ? "pl-2.5" : ""}`}
                >
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className={`inline-flex items-center gap-2.5 text-sm leading-5 transition-colors hover:text-[#1d5fe0] ${link.accent ? "font-semibold text-[#1d5fe0]" : "font-medium text-[#0e1b36]"}`}
                      >
                        {link.label}
                        {link.accent && <ArrowRight size={16} aria-hidden />}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>

      {menu.footer && (
        <div
          className={`flex items-center gap-8 border-t border-[#dde4ee] bg-[#f3f6fb] px-10 ${small ? "h-16" : "h-14"}`}
        >
          {menu.footer.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`flex items-center gap-2.5 text-sm font-semibold hover:text-[#1d5fe0] ${link.accent ? "text-[#1d5fe0]" : "text-[#0e1b36]"}`}
            >
              <span className={small ? "underline underline-offset-4" : ""}>
                {link.label}
              </span>
              <ArrowRight size={16} aria-hidden />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
