import Link from "next/link";
import SocialMeta from "@/components/SocialMeta";
import MagneticBento from "@/components/MagneticBento";
import SectionLabel from "@/components/sections/SectionLabel";
import KolamDivider from "@/components/decorative/KolamDivider";
import { officeAddress } from "@/data/contact";
import {
  ABOUT_HERO,
  ABOUT_WHY,
  ABOUT_PRODUCTS,
  ABOUT_NEXT,
  ABOUT_HOW,
  ABOUT_FOUNDERS,
  ABOUT_INDIAAI,
  ABOUT_JOIN,
} from "@/data/about-content";

export default function AboutPage() {
  return (
    <>
      <SocialMeta
        title="About Soket AI | Frontier AI for mission-critical work"
        description="Soket AI is an AI research and product company building foundation models and systems for work where a wrong answer has a cost. Selected under the IndiaAI Mission."
        path="/about"
      />

      <main className="bg-paper text-ink">
        {/* Hero */}
        {/* No bottom padding: the ◇ divider below and the next section's
            padding already make the gap (same as the home page) */}
        <section className="section-gap !pb-0 text-center">
          <div className="container-content">
            <p className="font-geist-mono text-xs uppercase tracking-label text-muted mb-4">
              {ABOUT_HERO.label}
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-h1 font-medium tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
              {ABOUT_HERO.title}
            </h1>
            <p className="text-17 text-muted max-w-xl mx-auto leading-relaxed">
              {ABOUT_HERO.description}
            </p>
          </div>
        </section>

        <KolamDivider />

        {/* Why we exist */}
        <section className="section-gap border-t border-hairline">
          <div className="container-content grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <SectionLabel>{ABOUT_WHY.label}</SectionLabel>
            </div>
            <div className="lg:col-span-8">
              {ABOUT_WHY.paragraphs.map((text) => (
                <p
                  key={text.slice(0, 24)}
                  className="text-lg md:text-xl leading-relaxed mb-6"
                >
                  {text}
                </p>
              ))}
              <div className="flex flex-wrap gap-2">
                {ABOUT_WHY.domains.map((domain) => (
                  <span
                    key={domain}
                    className="font-geist-mono text-[10px] uppercase tracking-label px-2 py-1 bg-ink/5 text-muted"
                  >
                    {domain}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What we build */}
        <section className="section-gap border-t border-hairline">
          <div className="container-content">
            <SectionLabel>// WHAT WE BUILD</SectionLabel>
            <h2 className="text-3xl md:text-4xl lg:text-h2 font-medium tracking-tight mb-12">
              What we build
            </h2>
            <MagneticBento className="grid md:grid-cols-3 gap-4">
              {ABOUT_PRODUCTS.map(({ number, title, description, link }) => (
                <Link
                  key={title}
                  href={link.href}
                  className="flex flex-col border border-hairline p-6 lg:p-8 group"
                >
                  <span className="font-geist-mono text-xs text-soket-blue mb-4">
                    {number}
                  </span>
                  <h3 className="text-xl font-medium mb-3 group-hover:text-soket-blue transition-colors">
                    {title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed mb-6">
                    {description}
                  </p>
                  <span className="mt-auto font-geist text-sm group-hover:text-soket-blue transition-colors">
                    {link.label} →
                  </span>
                </Link>
              ))}
            </MagneticBento>

            {/* Where we're headed */}
            <div className="mt-4 grid lg:grid-cols-12 gap-6 p-6 lg:p-8 border border-soket-blue/40 bg-soket-blue/5">
              <div className="lg:col-span-4">
                <SectionLabel className="!text-soket-blue">
                  {ABOUT_NEXT.label}
                </SectionLabel>
                <h3 className="text-xl font-medium">{ABOUT_NEXT.title}</h3>
              </div>
              <p className="lg:col-span-8 text-base leading-relaxed">
                {ABOUT_NEXT.description}
              </p>
            </div>
          </div>
        </section>

        {/* How we build */}
        <section className="section-gap border-t border-hairline">
          <div className="container-content">
            <SectionLabel>{ABOUT_HOW.label}</SectionLabel>
            <h2 className="text-3xl md:text-4xl lg:text-h2 font-medium tracking-tight mb-12">
              {ABOUT_HOW.title}
            </h2>
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-6">
                {ABOUT_HOW.paragraphs.map((text) => (
                  <p
                    key={text.slice(0, 24)}
                    className="text-base text-muted leading-relaxed mb-6"
                  >
                    {text}
                  </p>
                ))}
              </div>
              <div className="lg:col-span-6">
                <p className="text-base font-medium mb-4">
                  {ABOUT_HOW.principlesIntro}
                </p>
                <ol className="border-t border-hairline">
                  {ABOUT_HOW.principles.map((principle, index) => (
                    <li
                      key={principle}
                      className="flex gap-4 py-4 border-b border-hairline"
                    >
                      <span className="font-geist-mono text-xs text-soket-blue pt-1">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-base">{principle}</span>
                    </li>
                  ))}
                </ol>
                <p className="text-base text-muted leading-relaxed mt-6">
                  {ABOUT_HOW.closing}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Founders */}
        <section className="section-gap border-t border-hairline">
          <div className="container-content">
            <SectionLabel>{ABOUT_FOUNDERS.label}</SectionLabel>
            <h2 className="text-3xl md:text-4xl lg:text-h2 font-medium tracking-tight mb-4">
              {ABOUT_FOUNDERS.title}
            </h2>
            <p className="text-17 text-muted leading-relaxed mb-10 max-w-2xl">
              {ABOUT_FOUNDERS.intro}
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {ABOUT_FOUNDERS.people.map(({ name, role, note }) => (
                <article key={name} className="border border-hairline p-6 lg:p-8">
                  <h3 className="text-xl font-medium mb-1">{name}</h3>
                  <p className="font-geist-mono text-xs uppercase tracking-label text-soket-blue mb-4">
                    {role}
                  </p>
                  <p className="text-sm text-muted leading-relaxed">{note}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* IndiaAI Mission */}
        <section className="section-gap border-t border-hairline">
          <div className="container-content grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <SectionLabel>{ABOUT_INDIAAI.label}</SectionLabel>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight">
                {ABOUT_INDIAAI.title}
              </h2>
            </div>
            <p className="lg:col-span-8 text-lg md:text-xl leading-relaxed">
              {ABOUT_INDIAAI.description}
            </p>
          </div>
        </section>

        {/* Join us */}
        <section className="bg-ink text-white py-16 lg:py-20">
          <div className="container-content">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="max-w-xl">
                <h2 className="text-2xl md:text-3xl font-medium mb-4">
                  {ABOUT_JOIN.title}
                </h2>
                <p className="text-white/60 leading-relaxed">
                  {ABOUT_JOIN.description}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <Link
                  href={ABOUT_JOIN.primaryAction.href}
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-ink font-geist text-sm hover:bg-soket-blue hover:text-white transition-colors"
                >
                  {ABOUT_JOIN.primaryAction.label} →
                </Link>
                <Link
                  href={ABOUT_JOIN.secondaryAction.href}
                  className="inline-flex items-center justify-center px-6 py-3 border border-white/30 text-white font-geist text-sm hover:border-white transition-colors"
                >
                  {ABOUT_JOIN.secondaryAction.label}
                </Link>
              </div>
            </div>
            {ABOUT_JOIN.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={ABOUT_JOIN.photo.large}
                srcSet={`${ABOUT_JOIN.photo.small} 1200w, ${ABOUT_JOIN.photo.large} 2400w`}
                sizes="(min-width: 1024px) 952px, calc(100vw - 48px)"
                width={ABOUT_JOIN.photo.width}
                height={ABOUT_JOIN.photo.height}
                alt={ABOUT_JOIN.photo.alt}
                loading="lazy"
                decoding="async"
                className="block w-full max-w-4xl h-auto mx-auto mt-10 lg:mt-14"
              />
            )}
          </div>
        </section>

        {/* Headquarters (the emails are already in the footer) */}
        <section className="py-16 lg:py-20">
          <div className="container-content">
            <div>
              <SectionLabel>// HEADQUARTERS</SectionLabel>
              <address className="not-italic text-base leading-relaxed">
                <strong className="font-medium">{officeAddress.name}</strong>
                {officeAddress.lines.map((line) => (
                  <span key={line} className="block text-muted">
                    {line}
                  </span>
                ))}
              </address>
              <Link
                href={officeAddress.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 font-geist text-sm text-soket-blue hover:underline"
              >
                View on Google Maps →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
