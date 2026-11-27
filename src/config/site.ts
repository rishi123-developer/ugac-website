/**
 * Central, editable site configuration.
 * Change contact details and social links here (or through environment
 * variables, see `.env.example`). Nothing else in the codebase hardcodes them.
 */

const env = (value: string | undefined) => (value && value.trim().length > 0 ? value.trim() : "");

export const siteConfig = {
  name: "UGAC",
  expansion: "Unicorn Global AI Company",
  tagline: "Intelligence for What's Next.",
  description:
    "UGAC — Unicorn Global AI Company — is building intelligent technology: AI tools, agentic AI systems, smart software and business automation for the next generation of work.",
  url: env(process.env.NEXT_PUBLIC_SITE_URL) || "https://example.com",
  year: new Date().getFullYear(),

  contact: {
    /** Leave empty until a real address exists. Set via NEXT_PUBLIC_CONTACT_EMAIL. */
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    /** Optional form backend (Formspree, Web3Forms, own API). Set via NEXT_PUBLIC_CONTACT_FORM_ENDPOINT. */
    formEndpoint: env(process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT),
  },

  /** Leave a URL empty to render a "coming soon" placeholder instead of a link. */
  socials: [
    { id: "linkedin", label: "LinkedIn", href: env(process.env.NEXT_PUBLIC_LINKEDIN_URL) },
    { id: "x", label: "X", href: env(process.env.NEXT_PUBLIC_X_URL) },
    { id: "instagram", label: "Instagram", href: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL) },
    { id: "github", label: "GitHub", href: env(process.env.NEXT_PUBLIC_GITHUB_URL) },
  ],

  nav: [
    { href: "/", label: "Home" },
    { href: "/about/", label: "About" },
    { href: "/solutions/", label: "Solutions" },
    { href: "/innovation/", label: "Innovation" },
    { href: "/contact/", label: "Contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
