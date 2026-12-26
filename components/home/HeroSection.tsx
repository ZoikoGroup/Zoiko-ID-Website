import Image from "next/image";
import type { ReactNode } from "react";

import { ButtonLink } from "./shared";

const perks = [
  "Deploy in minutes",
  "Free developer tier",
  "No credit card required",
];

// Placeholder marks: swap for the real customer logos.
const logoPaths = [
  "M8 1l7 7-7 7-7-7zM8 6L6 8l2 2 2-2z",
  "M2 2h6v6H2zM8 8h6v6H8zM9 2h5v5H9z",
  "M8 1l3 3-3 3-3-3zM4 5l3 3-3 3-3-3zM12 5l3 3-3 3-3-3zM8 9l3 3-3 3-3-3z",
  "M5 1h6l4 4v6l-4 4H5l-4-4V5zM6 5L5 6v4l1 1h4l1-1V6l-1-1z",
  "M1 3l7 5-7 5zM15 3L8 8l7 5z",
  "M8 2l7 12h-4L8 8l-3 6H1z",
];

const compliance = [
  { title: "SOC 2", sub: "TYPE II" },
  { title: "ISO", sub: "27001" },
  { title: "HIPAA", sub: "READY" },
  { title: "GDPR", sub: "COMPLIANT" },
];

function Card({
  title,
  className,
  children,
}: {
  title: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`absolute rounded-[0.8em] border border-white/15 bg-slate-800/80 p-[1.2em] text-slate-300 shadow-xl backdrop-blur-md ${className}`}
    >
      <p className="mb-[0.8em] whitespace-nowrap text-[1.15em] font-bold text-white">
        {title}
      </p>
      {children}
    </div>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="space-y-[0.5em]">
      {rows.map(([label, value]) => (
        <div key={label} className="flex gap-[0.6em] whitespace-nowrap">
          <dt className="w-[6.5em] shrink-0 text-slate-400">{label}:</dt>
          <dd className="text-white">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function HeroSection() {
  return (
    // Negative top margin pulls the hero up behind the floating header;
    // matches the header height at each breakpoint (see Header.tsx).
    <section className="relative -mt-20 overflow-hidden bg-linear-to-b from-azure-9 via-azure-13 to-azure-11 px-6 pb-16 pt-32 sm:-mt-24 sm:px-10 sm:pt-40 lg:-mt-[116px] lg:pt-[166px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 -top-8 h-[1010px] w-[1907px] rounded-[524px] bg-radial from-cyan-49/20 to-cyan-49/0 to-70% blur-[50px]"
      />

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col items-center gap-14 xl:flex-row xl:justify-between xl:gap-10">
        {/* Left column */}
        <div className="flex w-full max-w-[620px] flex-col items-start font-manrope">
          <p className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-200">
            <span aria-hidden="true" className="text-indigo-400">
              ✦
            </span>
            Enterprise identity &amp; delegated authority infrastructure
          </p>

          <h1 className="mt-7 font-dm-serif text-[2.5rem] font-normal leading-[1.12] text-white-solid sm:text-[3rem]">
            Identity beyond login. Built
            for{" "}
            <span className="bg-linear-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              every actor.
            </span>
          </h1>

          <p className="mt-5 max-w-[520px] text-base leading-7 text-slate-300">
            Authenticate humans, workloads, and AI agents. Verify credentials,
            delegate bounded authority, and enforce continuous trust with
            immutable audit-ready evidence—all through one unified programmable
            trust layer.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/sandbox">
              Try now{" "}
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </ButtonLink>
            <ButtonLink href="/documentation" variant="secondary">
              View docs{" "}
              <span aria-hidden="true" className="ml-2">
                ↗
              </span>
            </ButtonLink>
          </div>

          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-400">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-1.5">
                <span aria-hidden="true" className="text-emerald-400">
                  ✓
                </span>
                {perk}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex w-full max-w-[580px] flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
            <div className="sm:border-r sm:border-white/10 sm:pr-7">
              <p className="text-xs text-slate-400">
                Trusted by 150+ enterprises worldwide
              </p>
              <div
                aria-hidden="true"
                className="mt-3 flex gap-4 text-slate-300"
              >
                {logoPaths.map((d) => (
                  <svg
                    key={d}
                    viewBox="0 0 16 16"
                    className="h-4 w-4"
                    fill="currentColor"
                  >
                    <path d={d} fillRule="evenodd" />
                  </svg>
                ))}
              </div>
            </div>

            <ul className="flex flex-wrap gap-4">
              {compliance.map((item) => (
                <li
                  key={item.title}
                  className="flex items-center gap-1.5 text-slate-200"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 12l3 3 5-6" />
                  </svg>
                  <span className="text-[11px] font-bold leading-tight">
                    {item.title}
                    <span className="block text-[9px] font-medium text-slate-400">
                      {item.sub}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right column: everything scales with this box (1em = 10px at 540px wide) */}
        <div className="@container w-full max-w-[540px] shrink-0 xl:mr-9">
          <div className="relative aspect-[540/554] font-manrope text-[1.852cqw] leading-snug">
            <Image
              src="/home/hero.png"
              alt="Engineer verifying her identity with a phone passkey and a hardware security key"
              fill
              preload
              sizes="(min-width: 640px) 540px, 90vw"
              className="rounded-[2.4em] object-cover"
            />

            <Card
              title="Human Identity Verified"
              className="left-[-4.5%] top-[8%] w-[19em]"
            >
              <div className="flex items-center gap-[0.8em] rounded-[0.5em] border border-white/10 bg-white/5 p-[0.7em]">
                <Image
                  src="/home/pfp.png"
                  alt=""
                  width={32}
                  height={32}
                  className="h-[3.2em] w-[3.2em] rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-white">Elena Rostova</p>
                  <p className="text-slate-400">Principal Engineer</p>
                </div>
              </div>
              <p className="mt-[0.9em] text-emerald-400">
                Identity Authenticated ✓
              </p>
            </Card>

            <Card
              title="Passkey & FIDO2 Auth"
              className="left-[-7.5%] top-[34%] w-[19em]"
            >
              <Rows
                rows={[
                  ["Hardware Key", "Tapped"],
                  ["Biometrics", "Verified"],
                  ["Protocol", "FIDO2 / WebAuthn"],
                ]}
              />
            </Card>

            <Card
              title="Continuous Signal Evaluation"
              className="right-[-7%] top-[5.5%] w-[19.5em]"
            >
              <p>
                Risk: <span className="text-emerald-400">0.02 | Low Risk</span>
              </p>
              <p className="mt-[0.5em] text-slate-400">Network Telemetry</p>
              <div className="flex items-center justify-between">
                <ul className="mt-[0.4em] space-y-[0.2em]">
                  {["Active", "Evaluation", "Active", "Evaluation"].map(
                    (s, i) => (
                      <li key={i} className="flex items-center gap-[0.5em]">
                        <span className="h-[0.5em] w-[0.5em] rounded-full bg-emerald-400" />
                        {s}
                      </li>
                    ),
                  )}
                </ul>
                <svg
                  viewBox="0 0 64 64"
                  className="h-[6.5em] w-[6.5em]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M32 32L45 6a29 29 0 0 1 13 13z"
                    className="fill-emerald-400/60"
                  />
                  <g className="stroke-white/25">
                    <circle cx="32" cy="32" r="29" />
                    <circle cx="32" cy="32" r="18" />
                    <circle cx="32" cy="32" r="7" />
                    <path d="M3 32h58M32 3v58" />
                  </g>
                </svg>
              </div>
            </Card>

            <Card
              title="Delegated Session Scope"
              className="right-[-6%] top-[48.5%] w-[19.5em]"
            >
              <Rows
                rows={[
                  ["Role", "Infrastructure Lead"],
                  ["Scope", "Bounded Admin Access"],
                  ["Session", "2h Remaining"],
                ]}
              />
              <p className="mt-[0.9em] text-emerald-400">Authorized ✓</p>
            </Card>

            <Card
              title="Immutable Evidence Log"
              className="right-[-5%] top-[76%] w-[22.5em]"
            >
              <Rows
                rows={[
                  ["Evidence", "Cryptographically Signed ✓"],
                  ["Timestamp", "14:22:08 UTC"],
                  ["Event", "Session Initiated"],
                ]}
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
