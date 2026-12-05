// EKA-1 details, in one place. Used by:
// - the home page black box (first slide), components/hero/DerivationTrace.jsx
// - the home page EKA-1 product card, components/sections/ProductsSection.jsx
// - the Project EKA page, components/ProjectEkaPage.jsx
// - every "Hugging Face" button (top bar, header, home hero), data/content.js

export const EKA1 = {
  name: "EKA-1",
  tagline: "Open weights on Hugging Face",
  summary: "Math · Code · Reasoning model from Project EKA",
  released: "1 December 2026",

  // The 4 specs, worded as the team wrote them (black box + Project EKA page).
  specs: [
    "26.3B total · 3.6B active (Hybrid MoE)",
    "64K context window",
    "RASLNet architecture",
    "Supported by IndiaAI Mission · Apache 2.0",
  ],

  // The same facts as label / value pairs (home page product card).
  details: [
    { label: "Parameters", value: "26.3B total · 3.6B active (Hybrid MoE)" },
    { label: "Context window", value: "64K tokens" },
    { label: "Architecture", value: "RASLNet" },
    { label: "License", value: "Apache 2.0" },
    { label: "Supported by", value: "IndiaAI Mission" },
    { label: "Released", value: "1 December 2026" },
  ],

  // EKA-1's Hugging Face page (sent by the user 2026-12-01). Every Hugging
  // Face button on the site uses this. http links open in a new tab.
  huggingFace: {
    label: "Download on Hugging Face",
    href: "https://huggingface.co/soketlabs/EKA-1",
  },

  // The technical report PDF, kept on our own site (public/reports/). Its
  // buttons on the Project EKA page open the PDF itself in a new tab.
  technicalReport: {
    label: "EKA-1 Technical Report",
    href: "/reports/eka-1-technical-report.pdf",
  },
};
