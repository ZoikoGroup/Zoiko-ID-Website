import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Building2,
  ChevronRight,
  CodeXml,
  Coins,
  Database,
  FileText,
  Globe,
  Headset,
  IdCard,
  Layers,
  LockKeyhole,
  MapPin,
  Scale,
  Search,
  Settings,
  ShieldCheck,
  ShieldUser,
  User,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

type FooterColumn = {
  title: string;
  icon: LucideIcon;
  links: string[];
};

// No verification pages exist yet, so these links fall back to "#"
const verificationColumns: FooterColumn[] = [
  {
    title: "Individual verification",
    icon: User,
    links: [
      "Identity verification (KYC)",
      "ID document verification",
      "Guided ID & selfie capture",
      "Biometrics & liveness",
    ],
  },
  {
    title: "Business verification",
    icon: Building2,
    links: [
      "Business verification (KYB)",
      "Beneficial ownership & control",
      "Corporate representative authority",
      "Business credentials",
    ],
  },
  {
    title: "Credentials & digital trust",
    icon: IdCard,
    links: [
      "Academic & professional credentials",
      "Verifiable credentials",
      "Reusable identity",
      "Digital signing",
    ],
  },
  {
    title: "Risk & screening",
    icon: Search,
    links: [
      "AML & sanctions screening",
      "Fraud & risk signals",
      "Ongoing monitoring",
      "Manual review & decisions",
    ],
  },
];

const footerColumns: FooterColumn[] = [
  {
    title: "Platform",
    icon: Layers,
    links: [
      "Platform overview",
      "APIs & Integrations",
      "Evidence & Audit",
      "Architecture Overview",
    ],
  },
  {
    title: "Identity",
    icon: User,
    links: [
      "Authentication & SSO",
      "Identity Verification",
      "Credentials",
      "Organization Identity",
    ],
  },
  {
    title: "Solutions Access",
    icon: Database,
    links: [
      "B2B / SaaS Identity",
      "Verified Onboarding",
      "Customer & User Access",
      "Workforce & Enterprise Access",
    ],
  },
  {
    title: "Solutions Delegation",
    icon: Waypoints,
    links: [
      "AI Agent Security",
      "Regulated Services",
      "All Solutions",
      "Delegated Third-Party Access",
    ],
  },
  {
    title: "Developers",
    icon: CodeXml,
    links: ["Developer overview", "Quickstarts", "API Reference", "SDKs"],
  },
  {
    title: "Integrate & Operate",
    icon: Settings,
    links: ["Webhooks & Events", "Integrations", "Changelog", "Sandbox"],
  },
  {
    title: "Trust & Assurance",
    icon: ShieldCheck,
    links: ["Security", "Privacy", "Trust Center", "Compliance & Standards"],
  },
  {
    title: "Security Operations",
    icon: LockKeyhole,
    links: [
      "Availability / Status",
      "Security Advisories",
      "Responsible Disclosure",
      "Security contact",
    ],
  },
  {
    title: "Resources Learn",
    icon: BookOpen,
    links: [
      "Identity Guides",
      "Architecture Guides",
      "Delegated Authority Explainers",
      "Machine & Agent Identity Guides",
    ],
  },
  {
    title: "Resources Reference",
    icon: FileText,
    links: ["Research", "FAQ", "Glossary", "Updates"],
  },
  {
    title: "Pricing & Enterprise",
    icon: Coins,
    links: [
      "Pricing overview",
      "Enterprise",
      "Platform & Usage Model",
      "Talk to Sales",
    ],
  },
  {
    title: "Company",
    icon: Building2,
    links: ["About Zoiko iD", "Zoiko Tech Inc.", "Careers", "Contact"],
  },
  {
    title: "Support & Accessibility",
    icon: Headset,
    links: ["Help & Support", "Documentation", "Accessibility", "Sitemap"],
  },
  {
    title: "Legal & Privacy",
    icon: Scale,
    links: ["Terms of Use", "Privacy Notice", "Cookie Notice", "Cookie Settings"],
  },
  {
    title: "Locations & Connect",
    icon: MapPin,
    links: [
      "Headquarters",
      "Media / Press",
      "European Headquarters",
      "Procurement / Enterprise",
    ],
  },
  {
    title: "Authority & Trust",
    icon: Award,
    links: [
      "Authorization & Delegated Authority",
      "Machine & Agent Identity",
      "Continuous Trust & Revocation",
      "Responsible AI & Agent Governance",
    ],
  },
];

// Footer links that already have a page; the rest point to "#" for now
const footerRoutes: Record<string, string> = {
  "About Zoiko iD": "/about-us",
  "Organization Identity": "/organization-identity",
  "Authentication & SSO": "/authentication-sso",
  "APIs & Integrations": "/apis-integrations",
  "Customer & User Access": "/customer-user-access",
  "B2B / SaaS Identity": "/b2b-saas",
  "Workforce & Enterprise Access": "/workforce-enterprise",
  "AI Agent Security": "/ai-agent-security",
  "Quickstarts": "/quickstarts",
  "Developer overview": "/overview",
  "Webhooks & Events": "/webhooks-events",
  "Evidence & Audit": "/reports",
  "Compliance & Standards": "/assurance-compliance-standards",
  "Delegated Third-Party Access": "/third-party-access",
  "Verified Onboarding": "/solutions-verified-onboarding",
  "Regulated Services": "/solutions-regulated-services",
  "Changelog": "/changelog",
  "Sandbox": "/sandbox",
  "Delegated Authority Explainers": "/authority-explainers",
  "Identity Guides": "/identity-guides",
  "Architecture Guides": "/architecture-guides",
  "Security Advisories": "/security-advisories",
  "Enterprise": "/enterprise",
  "Pricing overview": "/pricing-overview",
  "Help & Support": "/help-support",
  "Documentation": "/documentation",
  "Accessibility": "/accessibility",
  "Sitemap": "/support-accessibility-sitemap",
  "European Headquarters": "/european-headquarters",
  "Platform & Usage Model": "/platform-usage-model",
  "Talk to Sales": "/talk-to-sales",
  "Zoiko Tech Inc.": "/zoiko-tech-inc",
  "Careers": "/careers",
  "Contact": "/contact",
  "Headquarters": "/headquarters",
  "Privacy Notice": "/privacy-notice",
  "Terms of Use": "/legal-privacy-terms-of-use",
  "Cookie Notice": "/legal-privacy-cookie-notice",
  "Cookie Settings": "/legal-privacy-cookie-settings",
  "Security": "/security",
  "Machine & Agent Identity Guides": "/machine-agent-identity-guides",
  "API Reference": "/api-reference",
  "Integrations": "/integrations-operate",
  "Privacy": "/trust-assurance-privacy",
  "Trust Center": "/trust-center",
  "Availability / Status": "/availability-status",
  "Security contact": "/security-contact",
  "Media / Press": "/media-press",
  "Procurement / Enterprise": "/procurement-enterprise",
  "Authorization & Delegated Authority": "/authorization-delegated-authority",
  "Machine & Agent Identity": "/machine-agent-identity",
  "Continuous Trust & Revocation": "/continuous-trust",
  "Responsible AI & Agent Governance": "/responsible-ai-agent-governance",
  "SDKs": "/docs#api-sdk",
};

const offices = [
  {
    title: "Global Headquarters · United States",
    lines: ["1401 21st Street, Suite R", "Sacramento, CA 95811, United States"],
  },
  {
    title: "European Headquarters · United Kingdom",
    lines: [
      "167–169 Great Portland Street, 5th Floor",
      "London W1W 5PF, United Kingdom",
    ],
  },
  {
    title: "Pan-African Headquarters · South Africa",
    lines: [
      "9th Floor, 5th Street, Sandhurst",
      "Sandton, Johannesburg, Gauteng 2196,",
      "South Africa",
    ],
  },
  {
    title: "Pan-Asian Headquarters · India",
    lines: [
      "17, 2nd Floor, 7th Main Road, II Stage",
      "Hoysala Nagar, Indiranagar, Bengaluru North",
      "Karnataka 560038, India",
    ],
  },
];

const legalLinks = [
  "Terms of Use",
  "Privacy Notice",
  "Cookie Notice",
  "Cookie Settings",
  "Accessibility",
  "Security",
  "Responsible Disclosure",
  "Sitemap",
];

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1.5 0C0.67 0 0 0.67 0 1.5V14.5C0 15.33 0.67 16 1.5 16H14.5C15.33 16 16 15.33 16 14.5V1.5C16 0.67 15.33 0 14.5 0H1.5ZM4.85 6.1H2.6V13.4H4.85V6.1ZM3.73 2.6C3.01 2.6 2.43 3.18 2.43 3.9C2.43 4.62 3.01 5.2 3.73 5.2C4.45 5.2 5.03 4.62 5.03 3.9C5.03 3.18 4.45 2.6 3.73 2.6ZM8.47 6.1H6.32V13.4H8.56V9.79C8.56 8.84 8.74 7.92 9.92 7.92C11.08 7.92 11.1 9.01 11.1 9.85V13.4H13.35V9.4C13.35 7.43 12.92 5.92 10.63 5.92C9.53 5.92 8.79 6.52 8.49 7.09H8.47V6.1Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#FFFFFF" strokeWidth="1.5" aria-hidden="true">
      <rect x="1" y="1" width="14" height="14" rx="4" />
      <circle cx="8" cy="8" r="3.25" />
      <circle cx="12" cy="4" r="0.9" fill="#FFFFFF" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M9.4 16V8.9H11.8L12.2 6H9.4V4.2C9.4 3.35 9.65 2.8 10.85 2.8H12.3V0.2C12.05 0.15 11.2 0.1 10.2 0.1C8.05 0.1 6.6 1.4 6.6 3.8V6H4.2V8.9H6.6V16H9.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15.67 4.2C15.48 3.5 14.94 2.96 14.25 2.77C13 2.43 8 2.43 8 2.43C8 2.43 3 2.43 1.75 2.77C1.06 2.96 0.52 3.5 0.33 4.2C0 5.46 0 8.07 0 8.07C0 8.07 0 10.69 0.33 11.94C0.52 12.64 1.06 13.18 1.75 13.37C3 13.71 8 13.71 8 13.71C8 13.71 13 13.71 14.25 13.37C14.94 13.18 15.48 12.64 15.67 11.94C16 10.69 16 8.07 16 8.07C16 8.07 16 5.46 15.67 4.2ZM6.36 10.45V5.7L10.55 8.07L6.36 10.45Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M12.6 0.75H15.05L9.69 6.88L16 15.25H11.06L7.19 10.18L2.76 15.25H0.3L6.04 8.69L0 0.75H5.06L8.56 5.38L12.6 0.75ZM11.74 13.77H13.1L4.32 2.15H2.86L11.74 13.77Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

const socialLinks = [
  { label: "LinkedIn", href: "#", icon: <LinkedInIcon /> },
  { label: "YouTube", href: "#", icon: <YouTubeIcon /> },
  { label: "Instagram", href: "#", icon: <InstagramIcon /> },
  { label: "Facebook", href: "#", icon: <FacebookIcon /> },
  { label: "X", href: "#", icon: <XIcon /> },
];

const linkStyle = "transition-colors duration-200 hover:text-[#12e6ea]";
const container = "mx-auto w-full max-w-[1536px] px-5 sm:px-8";

// Four columns per row, so each row can carry its own divider
const footerRows = [0, 4, 8, 12].map((i) => footerColumns.slice(i, i + 4));

function FooterWaves() {
  return (
    <svg
      viewBox="0 0 1536 130"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[130px] w-full"
    >
      <defs>
        <linearGradient id="footer-wave-left" x1="0" x2="1">
          <stop stopColor="#0fb5d0" stopOpacity="0.55" />
          <stop offset="1" stopColor="#0fb5d0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="footer-wave-right" x1="0" x2="1">
          <stop stopColor="#12e6ea" stopOpacity="0" />
          <stop offset="1" stopColor="#12e6ea" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <path d="M0 45C180 60 300 120 620 130H0Z" fill="url(#footer-wave-left)" />
      <path d="M0 95C240 60 420 80 760 130H0Z" fill="url(#footer-wave-left)" opacity="0.5" />
      <path d="M760 130C1100 120 1300 60 1536 30V130Z" fill="url(#footer-wave-right)" opacity="0.6" />
      <path d="M960 130C1240 115 1380 95 1536 62V130Z" fill="url(#footer-wave-right)" />
      <path d="M0 45C180 60 300 120 620 130" stroke="url(#footer-wave-left)" strokeWidth="2" />
      <path d="M760 130C1100 120 1300 60 1536 30" stroke="url(#footer-wave-right)" strokeWidth="2" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-gradient-to-b from-[#031327] via-[#03182f] to-[#04294a] font-manrope text-white">
      {/* Brand, social links and call to action */}
      <div
        className={`${container} flex flex-col gap-6 py-6 xl:flex-row xl:items-center xl:gap-4 xl:py-5 min-[95rem]:gap-6`}
      >
        <Link href="/" aria-label="Zoiko iD home" className="shrink-0">
          <Image
            src="/zoiko-id-logo-on-dark.webp"
            alt="Zoiko iD"
            width={240}
            height={56}
            className="h-auto w-[190px] xl:w-[160px] min-[95rem]:w-[200px]"
          />
        </Link>

        <div className="flex-1 border-white/70 xl:whitespace-nowrap xl:border-l xl:pl-5 min-[95rem]:ml-4 min-[95rem]:pl-10">
          <p className="text-lg font-bold leading-6 xl:text-base min-[95rem]:text-lg">
            Trusted identity, credentials &amp; delegated authority
            infrastructure
          </p>
          <p className="mt-0.5 text-[15px] leading-6 xl:text-[13px] min-[87.5rem]:text-sm min-[95rem]:text-[15px]">
            Identity and verification infrastructure for people, organizations,
            services, machines and AI agents.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-10 gap-y-5 xl:shrink-0 xl:flex-nowrap xl:gap-x-4 min-[95rem]:gap-x-10">
          <div className="flex items-center gap-3 border-white/70 xl:gap-2 xl:border-l xl:pl-4 min-[95rem]:gap-3 min-[95rem]:pl-8">
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex size-8 items-center justify-center rounded-md border border-white/70 transition-colors duration-200 hover:border-[#12e6ea] hover:bg-[#12e6ea]/20"
              >
                {social.icon}
              </Link>
            ))}
          </div>
          <Link
            href="/talk-to-an-expert"
            className="flex h-9 items-center gap-2 whitespace-nowrap rounded-md bg-[#0ceef2] px-5 text-[15px] xl:px-3 xl:text-sm min-[95rem]:px-5 min-[95rem]:text-[15px] font-bold text-[#04152b] transition-colors duration-200 hover:bg-[#5ff6f8]"
          >
            Talk to an expert
            <ChevronRight size={16} strokeWidth={2.5} aria-hidden />
          </Link>
        </div>
      </div>

      {/* Verification */}
      <div className="mx-auto w-full max-w-[1536px] px-3 sm:px-6">
        <section
          aria-labelledby="footer-verification"
          className="flex flex-col gap-6 rounded-lg border border-[#2b9db5] bg-gradient-to-r from-[#07405a] via-[#052b47] to-[#06354f] px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:gap-4 lg:px-4 lg:py-2.5 min-[90rem]:gap-6 min-[90rem]:px-6"
        >
          <div className="flex shrink-0 items-center gap-4 text-[#12e6ea] lg:gap-2.5 min-[90rem]:gap-4">
            <ShieldUser
              strokeWidth={1.25}
              aria-hidden
              className="size-[52px] lg:size-9 min-[90rem]:size-[52px]"
            />
            <h2
              id="footer-verification"
              className="border-l border-white/60 pl-4 text-2xl font-extrabold uppercase sm:text-[30px] lg:py-4 lg:pl-2.5 lg:text-base xl:text-xl min-[90rem]:pl-4 min-[90rem]:text-[26px] min-[95rem]:text-[30px]"
            >
              Verification
            </h2>
          </div>

          <div className="grid flex-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-[repeat(4,auto)] lg:justify-between lg:gap-x-2 min-[90rem]:gap-x-4">
            {verificationColumns.map((column) => (
              <div
                key={column.title}
                className="flex gap-2.5 border-white/50 lg:gap-1.5 lg:border-l lg:pl-2.5 min-[90rem]:gap-2.5 min-[90rem]:pl-4"
              >
                <column.icon
                  strokeWidth={1.5}
                  aria-hidden
                  className="size-6 shrink-0 lg:size-5 min-[90rem]:size-6 text-[#12e6ea]"
                />
                <div className="min-w-0">
                  <h3 className="text-base font-bold leading-6 lg:text-[13px] xl:whitespace-nowrap xl:text-sm min-[90rem]:text-base">
                    {column.title}
                  </h3>
                  <ul className="list-disc pl-3 text-[13px] leading-5 lg:text-[11px] xl:whitespace-nowrap xl:text-xs min-[90rem]:text-[13px] marker:text-[#12e6ea]">
                    {column.links.map((link) => (
                      <li key={link}>
                        <Link
                          href={footerRoutes[link] ?? "#"}
                          className={linkStyle}
                        >
                          {link}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer navigation */}
      <nav aria-label="Footer" className={container}>
        {footerRows.map((row) => (
          <div
            key={row[0].title}
            className="grid grid-cols-2 gap-x-4 gap-y-7 border-b border-white/40 py-5 last:border-b-0 lg:grid-cols-4 lg:gap-x-0 lg:py-2.5"
          >
            {row.map((column) => (
              <div
                key={column.title}
                className="flex min-w-0 flex-col gap-2 border-white/40 sm:flex-row sm:gap-5 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-2 xl:gap-7 xl:pl-9"
              >
                <column.icon
                  size={30}
                  strokeWidth={1.5}
                  aria-hidden
                  className="shrink-0 text-[#12e6ea]"
                />
                <div className="min-w-0">
                  <h3 className="text-base font-bold leading-6 sm:text-lg">
                    {column.title}
                  </h3>
                  <ul className="mt-0.5 text-sm leading-5">
                    {column.links.map((link) => (
                      <li key={link} className="py-1 lg:py-0">
                        <Link
                          href={footerRoutes[link] ?? "#"}
                          className={linkStyle}
                        >
                          {link}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        ))}
      </nav>

      {/* Global presence */}
      <section
        aria-labelledby="footer-presence"
        className="border-y border-[#4d8ba3]"
      >
        <div
          className={`${container} flex flex-col gap-6 py-6 xl:flex-row xl:items-center xl:gap-4 xl:py-5 min-[95rem]:gap-6`}
        >
          <div className="flex shrink-0 items-center gap-3 text-[#12e6ea] xl:gap-2 min-[90rem]:gap-3">
            <Globe
              strokeWidth={1.5}
              aria-hidden
              className="size-[42px] xl:size-8 min-[90rem]:size-[42px]"
            />
            <h2
              id="footer-presence"
              className="text-2xl font-bold uppercase leading-[26px] xl:text-lg xl:leading-5 min-[90rem]:text-2xl min-[90rem]:leading-[26px]"
            >
              Global <br className="hidden xl:block" />
              Presence
            </h2>
          </div>

          <div className="grid flex-1 gap-x-4 gap-y-6 sm:grid-cols-2 xl:grid-cols-[repeat(4,auto)] xl:justify-between xl:gap-x-2">
            {offices.map((office) => (
              <address
                key={office.title}
                className="flex gap-2 border-white/60 not-italic xl:gap-1.5 xl:whitespace-nowrap xl:border-l xl:pl-2.5 min-[95rem]:gap-2 min-[95rem]:pl-4"
              >
                <MapPin
                  aria-hidden
                  className="size-[22px] shrink-0 xl:size-[18px] min-[95rem]:size-[22px] fill-[#12e6ea] text-[#12e6ea] [&>circle]:fill-[#03182f]"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase leading-5 text-[#12e6ea] xl:text-[10px] min-[90rem]:text-[11px] min-[95rem]:text-xs">
                    {office.title}
                  </p>
                  <p className="text-[13px] leading-5 xl:text-[11px] min-[90rem]:text-xs min-[95rem]:text-[13px]">
                    {office.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                </div>
              </address>
            ))}
          </div>
        </div>
      </section>

      {/* Copyright and legal links */}
      <div className="relative pb-20 pt-4">
        <FooterWaves />
        <div className={`${container} relative text-center text-[13px] leading-5`}>
          <p>
            © 2026 Zoiko Tech Inc. A Zoiko Group company. All rights reserved.
          </p>
          <ul className="mt-1.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            {legalLinks.map((link, index) => (
              <li key={link} className="flex items-center gap-4">
                {index > 0 && (
                  // Separators only when the links fit on one line
                  <span
                    aria-hidden="true"
                    className="hidden size-1 rounded-full bg-[#12e6ea] lg:block"
                  />
                )}
                <Link href={footerRoutes[link] ?? "#"} className={linkStyle}>
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
