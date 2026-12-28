export type NavLink = { label: string; href: string; accent?: boolean };
export type Group = { heading: string; indent?: boolean; cols: NavLink[][] };
export type Menu = {
  label: string;
  width: number;
  groups: Group[];
  footer?: NavLink[];
};

// "Label|/href" ("#" when no href). A leading "*" marks a blue arrow link.
const col = (...items: string[]): NavLink[] =>
  items.map((item) => {
    const [label, href = "#"] = item.replace(/^\*/, "").split("|");
    return { label, href, accent: item.startsWith("*") };
  });

export const menus: Menu[] = [
  {
    label: "Platform",
    width: 1180,
    groups: [
      {
        heading: "Identity & access",
        cols: [
          col(
            "Authentication & SSO|/authentication-sso",
            "Organization identity|/organization-identity",
            "Directory provisioning",
          ),
        ],
      },
      {
        heading: "Authority & governance",
        cols: [
          col(
            "Authorization & delegated authority|/authorization-delegated-authority",
            "Policy engine",
            "Access governance",
          ),
        ],
      },
      {
        heading: "Machine & agent identity",
        cols: [
          col(
            "Machine & workload identity|/machine-agent-identity",
            "AI agent identity & governance|/machine-agent-identity",
          ),
        ],
      },
      {
        heading: "Continuous trust & evidence",
        cols: [
          col(
            "Continuous trust & revocation|/continuous-trust",
            "Workflow orchestration",
            "Evidence & audit|/reports",
            "Decision receipts",
          ),
        ],
      },
    ],
    footer: col("*Explore the platform", "Platform architecture"),
  },
  {
    label: "Solution",
    width: 1180,
    groups: [
      {
        heading: "By use case / identity type",
        indent: true,
        cols: [
          col(
            "Verified onboarding|/solutions-verified-onboarding",
            "KYC onboarding",
            "KYB onboarding",
            "B2B SaaS identity|/b2b-saas",
            "Customer & user access|/customer-user-access",
          ),
          col(
            "Workforce & enterprise access|/workforce-enterprise",
            "Delegated third-party access|/third-party-access",
            "AI agent security|/ai-agent-security",
            "Regulated services|/solutions-regulated-services",
          ),
        ],
      },
      {
        heading: "By industry",
        indent: true,
        cols: [
          col(
            "Financial services & fintech",
            "Healthcare",
            "Government & public sector",
            "Education & credentials",
          ),
          col(
            "Telecom & mobility",
            "Marketplaces & e-commerce",
            "Legal & professional services",
            "*Explore all solutions",
          ),
        ],
      },
    ],
  },
  {
    label: "Developers",
    width: 1180,
    groups: [
      {
        heading: "Build & integrate",
        indent: true,
        cols: [
          col(
            "Developer overview|/overview",
            "Documentation|/documentation",
            "API reference|/api-reference",
            "SDKs & libraries|/docs#api-sdk",
          ),
          col(
            "Quickstarts|/quickstarts",
            "Integration catalog|/apis-integrations",
            "Standards & interoperability|/standards-interoperability",
          ),
        ],
      },
      {
        heading: "Test & operate",
        indent: true,
        cols: [
          col(
            "Developer sandbox|/sandbox",
            "Webhooks & events|/webhooks-events",
            "Integration operations|/integrations-operate",
          ),
          col(
            "API errors & troubleshooting",
            "Changelog|/changelog",
            "Developer support|/help-support",
          ),
        ],
      },
    ],
    footer: col(
      "*View documentation|/documentation",
      "Explore sandbox|/sandbox",
    ),
  },
  {
    label: "Verification",
    width: 1180,
    groups: [
      {
        heading: "Individual verification",
        cols: [
          col(
            "Identity verification (KYC)",
            "ID document verification",
            "Guided ID & selfie capture",
            "Biometrics & liveness",
            "NFC document verification",
            "Proof of address",
            "Age assurance",
            "Email verification",
          ),
        ],
      },
      {
        heading: "Business verification",
        cols: [
          col(
            "Business verification (KYB)",
            "Beneficial ownership & control",
            "Corporate representative authority",
            "Business credentials",
          ),
        ],
      },
      {
        heading: "Credentials & digital trust",
        cols: [
          col(
            "Academic & professional credentials",
            "Employment & insurance verification",
            "Verifiable credentials",
            "Reusable identity & consent",
            "Electronic signatures",
          ),
        ],
      },
      {
        heading: "Risk & compliance",
        cols: [
          col(
            "AML screening",
            "Ongoing screening",
            "Fraud & risk intelligence",
            "Identity rechecks",
            "Manual review & case management",
          ),
        ],
      },
    ],
    footer: col(
      "*Explore all verification services",
      "View verification coverage",
    ),
  },
  {
    label: "Trust",
    width: 1180,
    groups: [
      {
        heading: "Security & resilience",
        indent: true,
        cols: [
          col(
            "Security Center|/security",
            "Identity & biometric security",
            "Service commitments",
          ),
          col(
            "Security advisories|/security-advisories",
            "Responsible disclosure",
            "Security contact|/security-contact",
          ),
        ],
      },
      {
        heading: "Privacy & assurance",
        indent: true,
        cols: [
          col(
            "Privacy architecture|/trust-assurance-privacy",
            "Data residency",
            "Data retention & deletion|/privacy-notice",
            "Compliance & standards|/assurance-compliance-standards",
          ),
          col(
            "Assurance evidence",
            "Subprocessors",
            "Responsible AI|/responsible-ai-agent-governance",
            "Accessibility|/accessibility",
          ),
        ],
      },
    ],
    footer: col(
      "*Visit the Trust Center|/trust-center",
      "System Status|/availability-status",
      "Verification coverage",
    ),
  },
  {
    label: "Resources",
    width: 1180,
    groups: [
      {
        heading: "Knowledge & insights",
        indent: true,
        cols: [
          col(
            "Resource Center",
            "Identity guides|/identity-guides",
            "Architecture guides|/architecture-guides",
            "Delegated authority explainers|/authority-explainers",
          ),
          col(
            "Machine & agent identity guides|/machine-agent-identity-guides",
            "Research & reports",
            "News & updates",
            "Identity glossary",
          ),
        ],
      },
      {
        heading: "Customer enablement",
        cols: [
          col(
            "Help Center|/help-support",
            "Product training & tutorials",
            "Frequently asked questions",
            "Customer stories",
            "Contact support|/help-support",
          ),
        ],
      },
      {
        heading: "Company",
        cols: [
          col(
            "About Zoiko iD|/about-us",
            "Zoiko Tech Inc.|/zoiko-tech-inc",
            "Careers|/careers",
            "Media & press|/media-press",
            "Contact us|/contact",
            "*Explore all resources",
          ),
        ],
      },
    ],
  },
  {
    label: "Pricing",
    width: 314,
    groups: [
      {
        heading: "Pricing",
        indent: true,
        cols: [
          col(
            "Price overview|/pricing-overview",
            "Enterprise|/enterprise",
            "Platform & usage model|/platform-usage-model",
          ),
        ],
      },
    ],
    footer: col("*Talk to Sales|/talk-to-sales"),
  },
];
