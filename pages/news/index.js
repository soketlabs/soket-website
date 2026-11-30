import Head from "next/head";
import Link from "next/link";
import styles from "@/styles/BlogIndex.module.scss";
import { NEWS_HERO, NEWS_ITEMS, NEWS_MEDIA_CONTACT } from "@/data/news-content";

// Same look as the Blog page: every news item in its own box, all in one
// list, with a media contact at the bottom. Items are in data/news-content.js.
export default function NewsIndex() {
  const items = NEWS_ITEMS;
  const contact = NEWS_MEDIA_CONTACT;
  const emailReady = !contact.email.startsWith("XXXX");

  return (
    <>
      <Head>
        <title>News | Soket AI Labs</title>
        <meta name="description" content={NEWS_HERO.description} />
      </Head>
      <main className={styles.blog_index}>
        <div className={styles.header}>
          <p className={styles.label}>{NEWS_HERO.label}</p>
          <h1 className={styles.title}>{NEWS_HERO.title}</h1>
          <p className={styles.subtitle}>{NEWS_HERO.description}</p>
        </div>

        <div className={styles.blogs_list}>
          {items.map((item, index) => {
            const external = item.href.startsWith("http");
            return (
              <Link
                key={item.title}
                href={item.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`${styles.blog_card} ${
                  item.span === 2 ? styles.blog_card_wide : styles.blog_card_narrow
                }`}
              >
                {(item.date || item.source || item.year) && (
                  <div className={styles.blog_meta}>
                    <span className={styles.blog_date}>
                      {[item.date, item.source].filter(Boolean).join(" · ")}
                    </span>
                    {item.year && (
                      <span className={styles.blog_date}>{item.year}</span>
                    )}
                  </div>
                )}
                <h2 className={styles.blog_title}>{item.title}</h2>
                <p className={styles.blog_description}>{item.description}</p>
                <span className={styles.read_more}>
                  {external ? `Read on ${item.source} ↗` : "Read more"}
                  {!external && (
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className={styles.arrow}
                    >
                      <path
                        d="M3 8H13M13 8L9 4M13 8L9 12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Media contact */}
        <section className="mt-16 border border-hairline p-8 lg:p-10 text-center">
          <p className="font-geist-mono text-xs uppercase tracking-label text-muted mb-3">
            {contact.label}
          </p>
          <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-3">
            {contact.title}
          </h2>
          <p className="text-muted max-w-xl mx-auto mb-6">{contact.description}</p>
          <a
            href={emailReady ? `mailto:${contact.email}` : "#"}
            className="inline-flex items-center justify-center px-6 py-3 bg-ink text-white font-geist text-sm hover:bg-soket-blue transition-colors"
          >
            {contact.email}
          </a>
        </section>
      </main>
    </>
  );
}
