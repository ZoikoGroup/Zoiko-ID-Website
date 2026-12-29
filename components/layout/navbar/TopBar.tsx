import Link from "next/link";
import {
  Activity,
  ChevronDown,
  CircleQuestionMark,
  Globe,
  Headphones,
  UserRound,
} from "lucide-react";
import { utilityLinks } from "./data";

const item =
  "flex items-center gap-2.5 whitespace-nowrap transition-colors hover:text-[#12e6ea]";

// Desktop only; the mobile menu lists the same links
export default function TopBar() {
  const { verificationHelp, helpCenter, systemStatus, signIn } = utilityLinks;

  return (
    <div className="relative z-[60] hidden bg-gradient-to-b from-[#0a2446] to-[#0d3160] font-manrope text-white xl:block">
      <div className="mx-auto flex h-12 max-w-[1500px] items-center justify-end gap-8 px-6 text-sm font-medium">
        <Link href={verificationHelp.href} className={item}>
          <CircleQuestionMark size={18} strokeWidth={1.75} aria-hidden />
          {verificationHelp.label}
        </Link>
        <Link href={helpCenter.href} className={item}>
          <Headphones size={18} strokeWidth={1.75} aria-hidden />
          {helpCenter.label}
        </Link>
        <Link href={systemStatus.href} className={item}>
          <Activity size={18} strokeWidth={1.75} aria-hidden />
          {systemStatus.label}
        </Link>
        {/* English is the only language the site has today */}
        <details className="group relative">
          <summary
            className={`${item} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
          >
            <Globe size={18} strokeWidth={1.75} aria-hidden />
            English (Global)
            <ChevronDown
              size={14}
              aria-hidden
              className="transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="absolute right-0 top-full mt-2 whitespace-nowrap rounded-lg bg-white px-4 py-2.5 text-[#0a1428] shadow-lg">
            English (Global) <span aria-hidden>✓</span>
          </p>
        </details>
        <Link href={signIn.href} className={item}>
          <UserRound size={18} strokeWidth={1.75} aria-hidden />
          {signIn.label}
        </Link>
      </div>
    </div>
  );
}
