import Link from "next/link";
import { EKA1 } from "@/data/eka-1";

// EKA-1's 4 specs and the Hugging Face button, in the same black style as the
// slideshow at the top of the home page. Shown in the Products section, where
// the EKA-1 card used to be (the card is now that slideshow's first slide).
const Check = () => (
  <span
    className="inline-flex items-center justify-center w-4 h-4 text-emerald-400 shrink-0"
    aria-hidden="true"
  >
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path
        d="M2 6L5 9L10 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

const EkaSpecsBox = () => {
  const { href, label } = EKA1.huggingFace;

  return (
    <div className="bg-ink text-white p-5 sm:p-6 lg:p-8 font-geist-mono text-xs sm:text-sm relative flex flex-col h-full">
      <div
        className="absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "8px 8px",
        }}
        aria-hidden="true"
      />

      <div className="flex items-center gap-2 mb-4">
        <span className="w-2 h-2 bg-emerald-400 shrink-0" aria-hidden="true" />
        <span className="text-xs uppercase tracking-label text-white/60">
          {EKA1.name}
          <span className="text-white/40"> · {EKA1.tagline}</span>
        </span>
      </div>

      <p className="text-white/90 mb-5 sm:mb-6 text-xs sm:text-sm leading-relaxed break-words">
        {EKA1.summary}
      </p>

      <ul className="space-y-2.5 mb-5 sm:mb-6">
        {EKA1.specs.map((spec, index) => (
          <li key={spec} className="flex items-start gap-2 sm:gap-3">
            <span className="text-white/40 w-4 shrink-0 text-right">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-white/80 flex-1 min-w-0 break-words">{spec}</span>
            <Check />
          </li>
        ))}
      </ul>

      {/* Extra height (when stretched to match the cards beside it) goes
          here, so the button sits at the bottom */}
      <div className="flex-1" aria-hidden="true" />

      <div className="pt-4 border-t border-white/20">
        <Link
          href={href}
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className="inline-flex items-center gap-2 h-9 bg-white text-ink px-4 font-geist text-xs sm:text-sm hover:bg-soket-blue hover:text-white transition-colors"
        >
          {label}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
};

export default EkaSpecsBox;
