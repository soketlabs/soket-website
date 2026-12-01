import Link from "next/link";
import { homeContent } from "@/data/content";
import DerivationTrace from "./DerivationTrace";
import LaunchBanner from "./LaunchBanner";
import AshokaChakra from "@/components/icons/AshokaChakra";

const HeroSection = () => {
  const { hero, launchBanner } = homeContent;

  return (
    // With the launch banner, it sits in the space under the menu bar (less
    // top padding) and the headline and black box move down below it.
    // No bottom padding: the ◇ divider (pages/index.jsx) and the next
    // section's own padding already make the gap under the numbers strip,
    // which then matches the gap between the other sections (2026-12-01).
    <section
      className={
        launchBanner
          ? "pt-8 sm:pt-10 lg:pt-12 pb-0 bg-paper"
          : "pt-[40px] sm:pt-[60px] lg:pt-[96px] pb-0 bg-paper"
      }
    >
      <div className="container-content">
        {launchBanner && (
          <div className="mb-10 sm:mb-14 lg:mb-20">
            <LaunchBanner />
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 xl:col-span-5">
            {/* Eyebrow */}
            <p className="font-geist-mono text-[11px] sm:text-xs uppercase tracking-label text-muted mb-5 sm:mb-6 leading-relaxed">
              {hero.eyebrow}
            </p>

            {/* H1 - The only h1 on the page */}
            <h1 className="text-[2rem] leading-[1.15] sm:text-4xl md:text-5xl lg:text-h1 font-medium text-ink mb-5 sm:mb-6 tracking-tight">
              {hero.headline}
            </h1>

            {/* Subline */}
            <p className="text-17 text-muted mb-8 max-w-lg">
              {hero.subline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-8 lg:mb-0">
              <Link
                href={hero.cta1.href}
                className="inline-flex items-center justify-center px-6 py-3 bg-ink text-white font-geist text-sm hover:bg-soket-dark transition-colors"
              >
                {hero.cta1.label}
              </Link>
              <Link
                href={hero.cta2.href}
                {...(hero.cta2.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-ink text-ink font-geist text-sm hover:border-soket-blue hover:text-soket-blue transition-colors"
              >
                {hero.cta2.label}
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          {/* Right Content - Derivation Trace Card */}
          <div className="lg:col-span-6 xl:col-span-7">
            <DerivationTrace />
          </div>
        </div>

        {/* Proof Strip */}
        <div className="mt-10 sm:mt-16 lg:mt-20 pt-6 sm:pt-8 border-t border-hairline">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-0">
            {hero.proofStrip.map((item, index) => (
              <div
                key={index}
                className={`${
                  index > 0 ? "lg:border-l lg:border-hairline lg:pl-6" : ""
                }`}
              >
                {item.label && (
                  <p className="font-geist-mono text-xs uppercase tracking-label text-muted mb-1">
                    {item.label}
                  </p>
                )}
                <p className="font-geist-mono text-sm text-ink font-medium flex items-center gap-2 break-words">
                  {item.value === "INDIAAI MISSION" && (
                    <AshokaChakra size={14} className="text-soket-blue shrink-0" />
                  )}
                  <span>{item.value}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
