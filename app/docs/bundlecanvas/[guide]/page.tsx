import Link from "next/link";
import { notFound } from "next/navigation";
import { StructuredData } from "../../../components/StructuredData";
import { products } from "../../../content/site";
import { absoluteUrl, pageMetadata, websiteId } from "../../../lib/metadata";
import styles from "../../multitier-discounts/guide.module.css";
import { guideGroups, guidePath, guides } from "../guides";

type Props = { params: Promise<{ guide: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ guide: slug }));

async function load(params: Props["params"]) {
  const { guide: slug } = await params;
  const index = guides.findIndex((guide) => guide.slug === slug);
  if (index < 0) notFound();
  return { guide: guides[index], next: guides[index + 1] };
}

export async function generateMetadata({ params }: Props) {
  const { guide } = await load(params);
  return pageMetadata(guide.metaTitle, guide.description, `${guidePath}/${guide.slug}`);
}

function Contents({ current, toc }: { current: string; toc: { id: string; label: string }[] }) {
  return (
    <>
      {guideGroups.map((group) => (
        <div key={group.title} className={styles.guideGroup}>
          <p>{group.title}</p>
          <ul>
            {group.guides.map(({ slug }) => (
              <li key={slug}>
                <Link href={`${guidePath}/${slug}`} aria-current={slug === current ? "page" : undefined}>
                  {guides.find((guide) => guide.slug === slug)?.title}
                </Link>
                {slug === current && (
                  <ul>
                    {toc.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

export default async function BundleCanvasGuide({ params }: Props) {
  const { guide, next } = await load(params);
  const canonical = absoluteUrl(`${guidePath}/${guide.slug}`);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: guide.metaTitle,
        description: guide.description,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
        about: { "@id": absoluteUrl("/apps/bundlecanvas#softwareapplication") },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Documentation", item: absoluteUrl("/docs") },
          { "@type": "ListItem", position: 3, name: "BundleCanvas", item: absoluteUrl(guidePath) },
          { "@type": "ListItem", position: 4, name: guide.title, item: canonical },
        ],
      },
    ],
  };

  return (
    <main className={styles.guide}>
      <StructuredData data={schema} />
      <header className={styles.guideHeader}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/docs">Documentation</Link><span aria-hidden="true">/</span>
            <Link href={guidePath}>BundleCanvas</Link>
          </nav>
          <h1>{guide.title}</h1>
          {products.bundlecanvas.availabilityStatus === "coming-soon" && (
            <p className={styles.edition}>BundleCanvas is coming soon. It is not on the Shopify App Store yet and cannot be installed.</p>
          )}
        </div>
      </header>
      <div className={`container ${styles.layout}`}>
        <aside className={styles.sidebar}>
          <nav className={styles.desktopContents} aria-label="BundleCanvas guide">
            <Contents current={guide.slug} toc={guide.toc} />
          </nav>
          <details className={styles.mobileContents}>
            <summary>All BundleCanvas guides</summary>
            <nav aria-label="BundleCanvas guide on mobile"><Contents current={guide.slug} toc={guide.toc} /></nav>
          </details>
        </aside>
        <article id="guide-content" className={styles.content}>
          {/* Checked-in, allowlisted HTML from scripts/import-bundlecanvas-help.mjs; never visitor input. */}
          <div className={styles.prose} dangerouslySetInnerHTML={{ __html: guide.html }} />
          <footer className={styles.guideFooter}>
            {next && <p>Next: <Link className="text-link" href={`${guidePath}/${next.slug}`}>{next.title}</Link></p>}
            <p>Something unclear? <Link className="text-link" href="/contact?product=bundlecanvas">Ask us</Link>.</p>
          </footer>
        </article>
      </div>
    </main>
  );
}
