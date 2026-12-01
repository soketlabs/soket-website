import Link from "next/link";
import { homeContent } from "@/data/content";
import EkaSpecsBox from "./EkaSpecsBox";
import SectionLabel from "./SectionLabel";

// Also used as the first slide of the black box at the top of the home page
// (components/hero/DerivationTrace.jsx), with:
// - bare: no padding, background or decoration (the slideshow box has them)
// - visibleCount: how many details are shown so far (they drop in one by one)
// - linksVisible: false hides the links until the details have all appeared
// Without these, the card shows everything at once.
export const ProductCard = ({ product, isFirst, bare = false, visibleCount, linksVisible }) => {
  const isPrimary = product.primary;
  const animated = visibleCount !== undefined;
  const linksHidden = linksVisible === false;

  return (
    <div
      className={
        bare
          ? "relative flex flex-col h-full font-geist"
          : `relative p-6 lg:p-8 flex flex-col h-full ${
              isPrimary
                ? "bg-ink text-white lg:col-span-5"
                : "bg-paper border border-hairline lg:col-span-3"
            }`
      }
    >
      {/* Dot grid decoration for primary card */}
      {isPrimary && !bare && (
        <div
          className="absolute top-0 right-0 w-32 h-32 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "10px 10px",
          }}
          aria-hidden="true"
        />
      )}

      {/* Number and Tag */}
      <div className="flex items-center justify-between mb-4">
        <span
          className={`font-geist-mono text-xs ${
            isPrimary ? "text-white/60" : "text-muted"
          }`}
        >
          {product.number}
        </span>
        {product.tag && (
          <span
            className={`font-geist-mono text-[10px] uppercase tracking-label px-2 py-1 ${
              isPrimary
                ? "bg-soket-blue text-white"
                : "bg-hairline text-muted"
            }`}
          >
            {product.tag}
          </span>
        )}
      </div>

      {/* Name */}
      <h3
        className={`text-xl lg:text-2xl font-medium mb-1 ${
          isPrimary ? "text-white" : "text-ink"
        }`}
      >
        {product.name}
      </h3>

      {/* Subtitle */}
      {product.subtitle && (
        <p
          className={`font-geist-mono text-xs mb-4 ${
            isPrimary ? "text-white/50" : "text-muted"
          }`}
        >
          {product.subtitle}
        </p>
      )}

      {/* Description */}
      <p
        className={`text-sm leading-relaxed mb-6 flex-grow ${
          isPrimary ? "text-white/70" : "text-muted"
        }`}
      >
        {product.description}
      </p>

      {/* Details (label / value pairs) */}
      {product.details && (
        <dl
          className={`grid grid-cols-2 gap-x-6 gap-y-3 mb-6 pt-4 border-t ${
            isPrimary ? "" : "border-hairline"
          }`}
          style={isPrimary ? { borderTopColor: "rgba(255, 255, 255, 0.15)" } : undefined}
        >
          {product.details.map(({ label, value }, index) => (
            <div
              key={label}
              className={
                animated
                  ? `transition-all duration-200 ${
                      index < visibleCount
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2"
                    }`
                  : undefined
              }
            >
              <dt
                className={`font-geist-mono text-[10px] uppercase tracking-label mb-1 ${
                  isPrimary ? "text-white/50" : "text-muted"
                }`}
              >
                {label}
              </dt>
              <dd className={`text-sm ${isPrimary ? "text-white" : "text-ink"}`}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {/* Spec Line */}
      <p
        className={`font-geist-mono text-xs uppercase tracking-label mb-6 ${
          isPrimary ? "text-white/90" : "text-muted"
        }`}
      >
        {product.spec}
      </p>

      {/* Links: one (link) or several (links) */}
      <div
        className={`flex flex-col items-start gap-3 transition-opacity duration-300 ${
          linksHidden ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        {(product.links || [product.link]).map(({ label, href }) => (
          <Link
            key={label}
            href={href}
            {...(href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            tabIndex={linksHidden ? -1 : undefined}
            className={`inline-flex items-center gap-2 font-geist-mono text-xs uppercase tracking-label transition-colors group ${
              isPrimary
                ? "text-white hover:text-soket-blue"
                : "text-ink hover:text-soket-blue"
            }`}
          >
            {label}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="transition-transform group-hover:translate-x-1"
            >
              <path
                d="M3 8H13M13 8L9 4M13 8L9 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        ))}
      </div>
    </div>
  );
};

const ProductsSection = () => {
  const { products } = homeContent;

  return (
    <section className="section-gap bg-paper border-t border-hairline">
      <div className="container-content">
        {/* Section Header */}
        <SectionLabel>{products.label}</SectionLabel>

        <h2 className="text-3xl md:text-4xl lg:text-h2 font-medium text-ink mb-4 tracking-tight">
          {products.headline}
        </h2>

        <p className="text-17 text-muted mb-12 max-w-2xl">
          {products.subline}
        </p>

        {/* Products Grid with Connectors */}
        <div className="relative">
          {/* Desktop: Connected cards layout */}
          <div className="hidden lg:grid lg:grid-cols-11 gap-0">
            {/* First slot: EKA-1's 4 specs and the Hugging Face button. It
                swapped places with the EKA-1 card, which is now the first
                slide of the black box at the top of the home page (user's
                request, 2026-12-01). */}
            <div className="lg:col-span-5">
              <EkaSpecsBox />
            </div>

            {/* Connector Arrow */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="flex items-center">
                <div className="w-4 h-px bg-hairline" />
                <svg
                  width="8"
                  height="12"
                  viewBox="0 0 8 12"
                  fill="none"
                  className="text-hairline"
                >
                  <path
                    d="M1 1L6 6L1 11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Loop and Inference Cards - span remaining */}
            <div className="lg:col-span-5 grid gap-px bg-hairline">
              <ProductCard product={products.items[1]} />
              <ProductCard product={products.items[2]} />
            </div>
          </div>

          {/* Mobile: Stacked cards */}
          <div className="lg:hidden space-y-4">
            {products.items.map((product, index) =>
              index === 0 ? (
                <EkaSpecsBox key={product.number} />
              ) : (
                <ProductCard key={product.number} product={product} isFirst={false} />
              ),
            )}
          </div>
        </div>

        {/* Fig caption */}
        <p className="mt-6 font-geist-mono text-[10px] text-muted">
          Fig. 2 — The Soket stack
        </p>
      </div>
    </section>
  );
};

export default ProductsSection;
