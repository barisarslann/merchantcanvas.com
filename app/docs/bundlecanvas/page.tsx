import Link from "next/link";
import { StructuredData } from "../../components/StructuredData";
import { products } from "../../content/site";
import { absoluteUrl, pageMetadata, websiteId } from "../../lib/metadata";
import styles from "../multitier-discounts/guide.module.css";
import { guideGroups, guidePath, guides } from "./guides";

const title = "BundleCanvas merchant guide";
const description =
  "Set up BundleCanvas on Shopify: create a box, show it in your theme, handle orders, stock and gift notes, and check the limits before you start.";
const canonical = absoluteUrl(guidePath);

export const metadata = pageMetadata(title, description, guidePath);

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: title,
      description,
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
        { "@type": "ListItem", position: 3, name: "BundleCanvas", item: canonical },
      ],
    },
  ],
};

export default function BundleCanvasGuideIndex() {
  return (
    <main className={styles.guide}>
      <StructuredData data={schema} />
      <header className={styles.guideHeader}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/docs">Documentation</Link><span aria-hidden="true">/</span>
            <span>BundleCanvas</span>
          </nav>
          <h1>{title}</h1>
          <p className={styles.intro}>
            BundleCanvas sells several products as one box. New here? Start with{" "}
            <Link className="text-link" href={`${guidePath}/getting-started`}>Getting started</Link>.
          </p>
          {products.bundlecanvas.availabilityStatus === "coming-soon" && (
            <p className={styles.edition}>BundleCanvas is coming soon. It is not on the Shopify App Store yet and cannot be installed.</p>
          )}
        </div>
      </header>
      <div className={`container ${styles.guideIndex}`}>
        {guideGroups.map((group) => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            <ul>
              {group.guides.map(({ slug, summary }) => (
                <li key={slug}>
                  <Link href={`${guidePath}/${slug}`}>{guides.find((guide) => guide.slug === slug)?.title}</Link>
                  <p>{summary}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className={styles.guideIndexFooter}>
          Can&apos;t find it? <Link className="text-link" href="/contact?product=bundlecanvas">Ask us</Link>. See also the{" "}
          <Link className="text-link" href="/apps/bundlecanvas">product overview</Link>.
        </p>
      </div>
    </main>
  );
}
