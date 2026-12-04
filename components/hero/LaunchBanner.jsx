import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { homeContent } from "@/data/content";

// Temporary EKA-1 launch banner at the top of the home page, built in the
// site's own style (same black, font, buttons and blue as the rest of the
// page). It recreates the team's "EKA-1_Live_Banner.mp4": the line after
// "EKA-1" changes every few seconds, and the "01" circle sends out rings.
// Settings and links are in data/content.js (launchBanner); set that to null
// to remove the banner.

const PHRASE_SECONDS = 3.5;

const useReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = (event) => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
};

export default function LaunchBanner() {
  const banner = homeContent.launchBanner;
  const reducedMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const phraseCount = banner ? banner.phrases.length : 0;

  useEffect(() => {
    if (reducedMotion || phraseCount < 2) return;
    const timer = setInterval(
      () => setPhraseIndex((index) => (index + 1) % phraseCount),
      PHRASE_SECONDS * 1000,
    );
    return () => clearInterval(timer);
  }, [reducedMotion, phraseCount]);

  if (!banner) return null;

  return (
    <div className="relative overflow-hidden bg-ink text-white">
      {/* Right side: glowing "01" circle with rings (decoration) */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden md:flex w-[40%] items-center justify-center"
        aria-hidden="true"
      >
        <div className="launch-glow absolute h-[26rem] w-[26rem] rounded-full" />
        <span className="launch-ring absolute h-40 w-40 rounded-full border border-soket-blue/60" />
        <span
          className="launch-ring absolute h-40 w-40 rounded-full border border-soket-blue/60"
          style={{ animationDelay: "1.2s" }}
        />
        <span
          className="launch-ring absolute h-40 w-40 rounded-full border border-soket-blue/60"
          style={{ animationDelay: "2.4s" }}
        />
        <span className="absolute h-72 w-72 rounded-full border border-white/5" />
        <span className="absolute h-[26rem] w-[26rem] rounded-full border border-white/5" />
        <span className="relative flex h-20 w-20 lg:h-24 lg:w-24 items-center justify-center rounded-full bg-soket-blue font-geist-mono text-sm lg:text-base text-white shadow-[0_0_60px_rgba(27,65,255,0.55)]">
          {banner.number}
        </span>
      </div>

      {/* Left side: the message and buttons */}
      {/* Same inner padding as the black slideshow box below it. 66% on
          laptops (62% below) so the three buttons fit on one line there. */}
      <div className="relative p-5 sm:p-6 lg:p-8 md:max-w-[62%] lg:max-w-[66%]">
        <p className="flex items-center gap-2 font-geist-mono text-[11px] sm:text-xs uppercase tracking-label text-white/60 mb-4 sm:mb-5">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            {!reducedMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {banner.label}
        </p>

        <h2 className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 mb-3 sm:mb-4 font-medium tracking-tight text-[1.75rem] leading-tight sm:text-4xl lg:text-[2.75rem]">
          <Image
            src={banner.logo}
            alt={banner.name}
            width={461}
            height={151}
            className="h-[1.5rem] sm:h-[2.1rem] lg:h-[2.6rem] w-auto brightness-0 invert"
          />
          {/* All lines share one spot, so the heading never changes size;
              only the current line is shown */}
          <span className="grid">
            {banner.phrases.map((phrase, index) => (
              <span
                key={phrase}
                className={`col-start-1 row-start-1 transition-all duration-500 ${
                  index === phraseIndex
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-2"
                }`}
                aria-hidden={index === phraseIndex ? undefined : true}
              >
                {phrase}
              </span>
            ))}
          </span>
        </h2>

        <p className="text-sm sm:text-17 text-white/60 mb-6 sm:mb-7">
          {banner.subline}
        </p>

        {/* Phones: the buttons stack at full width, so they line up.
            Wider screens: side by side, wrapping when there's no room. */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
          {banner.links.map(({ label, href, primary, trace }) => (
            <Link
              key={href}
              href={href}
              {...(href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className={`group relative inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 font-geist text-sm transition-colors ${
                primary
                  ? "bg-soket-blue text-white hover:bg-white hover:text-ink"
                  : "border border-white/30 text-white hover:border-white"
              }`}
            >
              {/* "trace" buttons: a short white streak travels around the
                  outline, sitting exactly on the 1px border. Hidden when the
                  visitor's device asks for reduced motion. */}
              {trace && (
                <svg className="launch-trace" aria-hidden="true">
                  <rect x="0" y="0" width="100%" height="100%" pathLength="100" />
                </svg>
              )}
              {label}
              <span
                aria-hidden="true"
                className={
                  trace
                    ? "inline-block transition-transform duration-200 group-hover:translate-x-[4px]"
                    : undefined
                }
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </div>

      <style jsx>{`
        .launch-glow {
          background: radial-gradient(
            circle,
            rgba(27, 65, 255, 0.22) 0%,
            rgba(27, 65, 255, 0.06) 40%,
            transparent 70%
          );
        }
        .launch-ring {
          opacity: 0;
          animation: launch-ring 3.6s ease-out infinite;
        }
        @keyframes launch-ring {
          0% {
            transform: scale(0.6);
            opacity: 0.7;
          }
          100% {
            transform: scale(2.6);
            opacity: 0;
          }
        }
        .launch-trace {
          position: absolute;
          left: -1px;
          top: -1px;
          width: calc(100% + 2px);
          height: calc(100% + 2px);
          pointer-events: none;
        }
        .launch-trace rect {
          fill: none;
          stroke: #fff;
          stroke-width: 2;
          stroke-dasharray: 14 86;
          animation: launch-trace 4s linear infinite;
        }
        @keyframes launch-trace {
          from {
            stroke-dashoffset: 100;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .launch-ring {
            animation: none;
            opacity: 0.35;
            transform: scale(1.4);
          }
          .launch-trace {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
