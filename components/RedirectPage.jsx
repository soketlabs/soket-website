import Head from "next/head";
import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/router";

// For a page that has moved. The site is static (GitHub Pages), so there is
// no server redirect: the browser is sent on by a meta refresh, and by the
// router once the page's script runs. The link is there if neither works.
export default function RedirectPage({ to }) {
  const router = useRouter();

  useEffect(() => {
    router.replace(to);
  }, [router, to]);

  return (
    <>
      <Head>
        <meta httpEquiv="refresh" content={`0; url=${to}`} />
        <link rel="canonical" href={`https://soket.ai${to}`} />
        <meta name="robots" content="noindex" />
      </Head>
      <main className="section-gap text-center">
        <p className="text-muted">
          This page has moved to <Link href={to} className="text-soket-blue">{to}</Link>
        </p>
      </main>
    </>
  );
}
