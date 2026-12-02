// Copy for the About page (pages/about.jsx), from the team's "About Us" doc.
// The office address and emails come from data/contact.js so they stay the
// same as on the Contact page.

export const ABOUT_HERO = {
  label: "// ABOUT SOKET AI",
  title: "Frontier AI for mission-critical work.",
  description:
    "Soket AI is an AI research and product company. We build foundation models and systems for work where a wrong answer has a cost.",
};

export const ABOUT_WHY = {
  label: "// WHY WE EXIST",
  paragraphs: [
    "Nations have long sought control over food, energy, industry, and digital infrastructure. The next frontier is superintelligence. Dependence on external platforms creates risk when systems are critical. We train models from first principles so institutions can run them on their own infrastructure, reason step by step, and verify results before they act.",
    "Our work is focused on mathematics, code, and reasoning. These are the capabilities needed in finance, cybersecurity, defence, public administration, and other regulated domains.",
  ],
  domains: [
    "Finance",
    "Cybersecurity",
    "Defence",
    "Public administration",
    "Regulated domains",
  ],
};

export const ABOUT_PRODUCTS = [
  {
    number: "01",
    title: "Project EKA",
    description:
      "Our initiative for frontier foundation models. The models are being trained for mathematics, code, and reasoning, and they support Indian, Global, and programming languages. EKA-1 is our 26-billion-parameter model and is live. Larger models, including a 100+ billion-parameter model, are already in training on IndiaAI Mission compute. The models are being designed to run on-premises, air-gapped, or in a customer's own cloud.",
    link: { label: "Explore Project EKA", href: "/project-eka" },
  },
  {
    number: "02",
    title: "Loop",
    description:
      "Our open-source agent harness, released under the Apache 2.0 licence. It is built for long-horizon, tool-using work. Agents run in sealed sandboxes, touch only the tools and data you allow, and operate on your own infrastructure. It is designed so teams can configure their own models and keep control of the session.",
    link: { label: "Explore Loop", href: "/loop" },
  },
  {
    number: "03",
    title: "Inference",
    description:
      "Serving and evaluation for EKA and selected open models. Deployment options are on your servers, fully air-gapped, or in your VPC. The same stack supports both research use and production workloads that require control and auditability.",
    link: { label: "Explore Inference", href: "/inference" },
  },
];

export const ABOUT_NEXT = {
  label: "// WHERE WE'RE HEADED",
  title: "MCR agents",
  description:
    "We are building toward MCR agents. These are systems that formalise a problem, derive a solution step by step, verify the result, and only then act. Every answer is expected to show its work so it can be checked.",
};

export const ABOUT_HOW = {
  label: "// HOW WE BUILD",
  title: "How we build",
  paragraphs: [
    "Building these systems requires scale and precision at every layer. We engineer large multimodal data pipelines that process text, code, and other modalities. We apply rigorous curation and tokenisation across natural languages and programming languages. Training infrastructure scales across thousands of GPUs, using multiple forms of parallelism.",
    "Beyond pretraining, we build reinforcement learning environments. These cover mathematical reasoning, coding tasks, and complex cybersecurity simulations that include vulnerable systems and multi-stage attack-and-defence scenarios. Models experiment, fail, and improve through millions of verifiable interactions. Safety research and benchmarking run alongside the training work.",
  ],
  principlesIntro: "We design for the following at every layer:",
  principles: [
    "Answers that can be traced back to steps and sources",
    "Evaluations, data lineage, and decision logs that can be inspected",
    "Red-teaming and guardrails for high-stakes use",
    "Responsible data practices and methods that can be published",
    "Efficiency measured as capability per GPU-hour and watt",
  ],
  closing:
    "The result is systems that institutions can audit and run under their own control.",
};

export const ABOUT_FOUNDERS = {
  label: "// FOUNDERS",
  title: "Founders",
  intro:
    "Soket AI was founded in 2019 by Abhishek Upperwal and Dr. Mayank Singh.",
  people: [
    {
      name: "Abhishek Upperwal",
      role: "Founder and CEO",
      note: "Previously studied at IISc Bengaluru.",
    },
    {
      name: "Dr. Mayank Singh",
      role: "Co-founder and Chief Science Officer",
      note: "Associate Professor at IIT Gandhinagar.",
    },
  ],
};

export const ABOUT_INDIAAI = {
  label: "// INDIAAI MISSION",
  title: "IndiaAI Mission",
  description:
    "Soket is one of the teams selected under the Government of India's IndiaAI Mission to build sovereign foundation models. Training uses sovereign compute. The systems are designed so that institutions can deploy and operate them without depending on external platforms for core inference.",
};

export const ABOUT_JOIN = {
  title: "Join us",
  description:
    "We are hiring researchers, engineers, and operators who want to work on foundation models, agent systems, and the infrastructure needed to run them under institutional control.",
  primaryAction: { label: "View open roles", href: "/careers/jobs" },
  secondaryAction: { label: "Contact us", href: "/contact" },
  // Team photo shown under the text. Two sizes of the same photo: phones load
  // the 1200px one, big screens the 2400px one.
  photo: {
    small: "/images/about/soket-team-1200.jpg",
    large: "/images/about/soket-team-2400.jpg",
    width: 2400,
    height: 1398,
    alt: "The Soket AI team",
  },
};
