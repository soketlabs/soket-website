import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { homeContent } from "@/data/content";
import { ProductCard } from "@/components/sections/ProductsSection";

const useReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return prefersReducedMotion;
};

const CheckIcon = ({ visible }) => (
  <span
    className={`inline-flex items-center justify-center w-4 h-4 text-emerald-400 shrink-0 transition-all duration-200 ${
      visible ? "opacity-100 scale-100" : "opacity-0 scale-75"
    }`}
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

// A derivation slide (Finance, Cybersecurity, Legal): its steps appear one by
// one, then the "Verified" line (or a button, if the slide has a `cta`).
const TraceSlide = ({ example, visibleSteps, isComplete }) => {
  const { cta } = example;

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-2 h-2 bg-emerald-400 shrink-0" aria-hidden="true" />
        <span className="text-xs uppercase tracking-label text-white/60">
          {example.domain}
          {example.tag && (
            <span className="text-white/40"> · {example.tag}</span>
          )}
        </span>
      </div>

      <p className="text-white/90 mb-5 sm:mb-6 text-xs sm:text-sm leading-relaxed break-words">
        {example.problem}
      </p>

      <div className="space-y-2.5 mb-5 sm:mb-6">
        {example.steps.map((step, index) => {
          const isVisible = index < visibleSteps;
          const showCheck = isVisible && step.verified;

          return (
            <div
              key={index}
              className={`flex items-start gap-2 sm:gap-3 transition-all duration-200 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{
                transform: isVisible ? "translateY(0)" : "translateY(8px)",
              }}
            >
              <span className="text-white/40 w-4 shrink-0 text-right">
                {(index + 1).toString().padStart(2, "0")}
              </span>
              <span className="text-white/80 flex-1 min-w-0 break-words">
                {step.text}
              </span>
              <CheckIcon visible={showCheck} />
            </div>
          );
        })}
      </div>

      {/* Extra height (the box is as tall as its tallest slide) goes here,
          so the bottom line sits in the same place on every slide */}
      <div className="flex-1" aria-hidden="true" />

      <div
        className={`pt-4 border-t border-white/20 min-h-[calc(3.25rem_+_1px)] flex flex-wrap items-center gap-2 transition-opacity duration-300 ${
          isComplete ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {cta ? (
          <Link
            href={cta.href}
            {...(cta.href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            tabIndex={isComplete ? undefined : -1}
            className="inline-flex items-center gap-2 h-9 bg-white text-ink px-4 font-geist text-xs sm:text-sm hover:bg-soket-blue hover:text-white transition-colors"
          >
            {cta.label}
            <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <>
            <CheckIcon visible={isComplete} />
            <span className="text-emerald-400 uppercase tracking-label text-xs font-medium">
              Verified
            </span>
            <span className="text-white/40">·</span>
            <span className="text-white/60 text-xs">
              {example.summary.steps} steps
            </span>
            <span className="text-white/40">·</span>
            <span className="text-white/60 text-xs">
              sources: {example.summary.sources}
            </span>
          </>
        )}
      </div>
    </div>
  );
};

// Slides with `card: true` show the EKA-1 product card (data/content.js
// products.items[0]); its details appear one by one, then its links.
const cardProduct = homeContent.products.items[0];
const stepCount = (example) =>
  example.card ? cardProduct.details.length : example.steps.length;

const DerivationTrace = ({ className = "" }) => {
  const { examples } = homeContent.derivationTrace;
  const prefersReducedMotion = useReducedMotion();

  const [currentExampleIndex, setCurrentExampleIndex] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const totalSteps = stepCount(examples[currentExampleIndex]);

  const resetAnimation = useCallback(() => {
    setVisibleSteps(0);
    setIsComplete(false);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleSteps(totalSteps);
      setIsComplete(true);
      return;
    }

    if (visibleSteps < totalSteps) {
      const timer = setTimeout(() => {
        setVisibleSteps((prev) => prev + 1);
      }, 400);
      return () => clearTimeout(timer);
    }

    if (visibleSteps === totalSteps && !isComplete) {
      const timer = setTimeout(() => {
        setIsComplete(true);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [visibleSteps, totalSteps, isComplete, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const cycleInterval = setInterval(() => {
      setCurrentExampleIndex((prev) => (prev + 1) % examples.length);
      resetAnimation();
    }, 8000);

    return () => clearInterval(cycleInterval);
  }, [examples.length, resetAnimation, prefersReducedMotion]);

  return (
    <div className={`bg-ink text-white p-5 sm:p-6 lg:p-8 font-geist-mono text-xs sm:text-sm relative flex flex-col ${className}`}>
      <div
        className="absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "8px 8px",
        }}
        aria-hidden="true"
      />

      {/* All slides share one grid cell, so the box is as tall as the
          tallest slide and doesn't change height between slides. Only the
          current slide is visible. */}
      <div className="grid flex-1">
        {examples.map((example, index) => {
          const isCurrent = index === currentExampleIndex;
          const shownSteps = isCurrent ? visibleSteps : 0;
          const complete = isCurrent && isComplete;

          return (
            <div
              key={example.domain}
              className={`col-start-1 row-start-1 min-w-0 ${isCurrent ? "" : "invisible"}`}
              aria-hidden={isCurrent ? undefined : true}
            >
              {example.card ? (
                <ProductCard
                  product={cardProduct}
                  bare
                  visibleCount={shownSteps}
                  linksVisible={complete}
                />
              ) : (
                <TraceSlide
                  example={example}
                  visibleSteps={shownSteps}
                  isComplete={complete}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
        <p className="text-[10px] text-white/30">Fig. 1 — Derivation trace</p>
        <div className="flex gap-1.5">
          {examples.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                setCurrentExampleIndex(index);
                resetAnimation();
              }}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                index === currentExampleIndex
                  ? "bg-white"
                  : "bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Show ${examples[index].domain} example`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DerivationTrace;
