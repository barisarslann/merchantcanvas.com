import Image from "next/image";
import Link from "next/link";
import { mtdEducation, type Product } from "../content/site";
import {
  absoluteUrl,
  organizationId,
  websiteId,
} from "../lib/metadata";
import { PricingGrid } from "./PricingGrid";
import { ProductView } from "./ProductView";
import { StructuredData } from "./StructuredData";
import { TrackedLink } from "./TrackedLink";

export function ProductPage({ product }: { product: Product }) {
  const productUrl = absoluteUrl(`/apps/${product.slug}`);
  const pageId = `${productUrl}#webpage`;
  const applicationId = `${productUrl}#softwareapplication`;
  const breadcrumbId = `${productUrl}#breadcrumb`;
  const faqId = `${productUrl}#faq`;
  const installUrl = product.installUrl;
  const actionHref = installUrl ?? product.primaryHref;
  const isInstallAction =
    product.availabilityStatus === "live" && Boolean(installUrl);

  const applicationName = product.listingName ?? product.name;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@id": pageId,
        "@type": "WebPage",
        url: productUrl,
        name: product.name,
        description: product.definition,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": applicationId },
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@id": applicationId,
        "@type": "SoftwareApplication",
        name: applicationName,
        ...(product.listingName ? { alternateName: product.name } : {}),
        applicationCategory: "BusinessApplication",
        operatingSystem: "Shopify",
        url: productUrl,
        ...(installUrl ? { downloadUrl: installUrl } : {}),
        description: product.definition,
        mainEntityOfPage: { "@id": pageId },
        ...(product.plans.length > 0 ? { offers: product.plans.map((plan) => {
          const offerAvailability =
            product.availabilityStatus === "live" &&
            plan.presentation === "card"
              ? "https://schema.org/InStock"
              : "https://schema.org/LimitedAvailability";

          return {
            "@id": `${productUrl}#offer-${plan.name.toLowerCase()}`,
            "@type": "Offer",
            name: `${applicationName} ${plan.name}`,
            url: installUrl ?? `${productUrl}#packages`,
            price: plan.price.replace(/[^0-9.]/g, "") || "0",
            priceCurrency: "USD",
            availability: offerAvailability,
            description:
              `${plan.limit}. ${plan.bestFor}. ${plan.eligibility}. ${product.availability}`,
            offeredBy: { "@id": organizationId },
          };
        }) } : {}),
        provider: { "@id": organizationId },
      },
      {
        "@id": faqId,
        "@type": "FAQPage",
        url: productUrl,
        isPartOf: { "@id": pageId },
        mainEntity: product.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@id": breadcrumbId,
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Apps",
            item: absoluteUrl("/apps"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: product.name,
            item: productUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <ProductView product={product.slug} />
      <StructuredData data={structuredData} />
      <main>
        <section className={`product-hero accent-${product.accent}`}>
          <div className="container">
            <div className="breadcrumbs">
              <Link href="/apps">Apps</Link>
              <span aria-hidden="true">/</span>
              <span>{product.name}</span>
            </div>
            <div className="product-hero-grid">
              <div>
                <p className="eyebrow">{product.eyebrow}</p>
                <h1>{product.headline}</h1>
                <p className="definition">{product.definition}</p>
                <p className="hero-copy">{product.summary}</p>
                <div className="hero-actions">
                  <TrackedLink
                    href={actionHref}
                    className="button button-primary"
                    eventName={
                      isInstallAction ? "install_intent" : "contact_intent"
                    }
                    eventData={{
                      product: product.slug,
                      placement: "product_hero",
                      ...(isInstallAction
                        ? { destination: "shopify_app_store" }
                        : {}),
                    }}
                  >
                    {product.primaryAction}
                  </TrackedLink>
                  {isInstallAction && (
                    <TrackedLink
                      href={`/contact?product=${product.slug}&intent=fit-check`}
                      className="button button-secondary"
                      eventName="contact_intent"
                      eventData={{
                        product: product.slug,
                        placement: "product_hero_secondary",
                      }}
                    >
                      Ask a fit question
                    </TrackedLink>
                  )}
                </div>
                <p className="availability-note">{product.availability}</p>
                {product.slug === "multitier-discounts" && (
                  <a className="text-link" href={`${mtdEducation.guideUrl}#quick-start`}>
                    Read the setup guide and {mtdEducation.tutorialCount} English tutorials
                  </a>
                )}
                {product.guide && (
                  <Link className="text-link" href={product.guide.href}>
                    {product.guide.label}
                  </Link>
                )}
              </div>
              {product.exampleCart ? (
                <ExampleCart cart={product.exampleCart} />
              ) : (
                <ProductWorkflowVisual product={product} />
              )}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container fit-grid">
            <div className="fit-card">
              <p className="eyebrow">Who it is for</p>
              <h2>Stores and teams it suits</h2>
              <ul className="plain-list">
                {product.for.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="fit-card fit-card-green">
              <p className="eyebrow">When it is useful</p>
              <h2>What it helps with</h2>
              <ul className="plain-list">
                {product.usefulWhen.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="fit-card fit-card-muted">
              <p className="eyebrow">Not the right fit if…</p>
              <h2>When to skip it</h2>
              <ul className="plain-list plain-list-cross">
                {product.notFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section section-ink">
          <div className="container">
            <div className="section-heading light">
              <div>
                <p className="eyebrow">How it works</p>
                <h2>Set up in four steps</h2>
              </div>
              <p>You do it inside Shopify Admin.</p>
            </div>
            <ol className="workflow-steps">
              {product.workflow.map((item) => (
                <li key={item.step}>
                  <span>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Features</p>
                <h2>What {product.name} helps you do</h2>
              </div>
            </div>
            <div className="capability-grid">
              {product.capabilities.map((capability, index) => (
                <article key={capability.title}>
                  <span>0{index + 1}</span>
                  <h3>{capability.title}</h3>
                  <p>{capability.copy}</p>
                  {capability.link && (
                    <Link className="text-link" href={capability.link.href}>
                      {capability.link.label} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {product.slug === "multitier-discounts" && (
          <section className="section section-soft" id="setup-guide" aria-labelledby="mtd-setup-heading">
            <div className="container related-resource">
              <div>
                <h2 id="mtd-setup-heading">Set up your first offer</h2>
                <p>
                  Use the written merchant guide or open one of its {mtdEducation.tutorialCount} English
                  video tutorials when you need it. Examples use a demo store;
                  test your own products, theme, and checkout before launch.
                </p>
                <ul className="plain-list">
                  {mtdEducation.tutorials.map((tutorial) => (
                    <li key={tutorial.anchor}>
                      <a href={`${mtdEducation.guideUrl}#${tutorial.anchor}`}>
                        {tutorial.title} ({tutorial.duration})
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <a className="button button-secondary" href={mtdEducation.guideUrl}>
                Open the merchant guide
              </a>
            </div>
          </section>
        )}

        {product.screenshots && (
          <section className="section section-soft">
            <div className="container">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Current product evidence</p>
                  <h2>Real screens from the app</h2>
                </div>
                <p>
                  These images come from the current product guide, not a
                  marketing mockup.
                </p>
              </div>
              <div className="screenshot-grid">
                {product.screenshots.map((screenshot) => (
                  <figure key={screenshot.src}>
                    <picture>
                      {screenshot.webpSrcSet && (
                        <source
                          type="image/webp"
                          srcSet={screenshot.webpSrcSet}
                          sizes="(max-width: 760px) calc(100vw - 58px), (max-width: 1288px) calc((100vw - 116px) / 2), 586px"
                        />
                      )}
                      <Image
                        src={screenshot.src}
                        alt={screenshot.alt}
                        width={screenshot.width}
                        height={screenshot.height}
                        unoptimized
                        loading="lazy"
                        sizes="(max-width: 760px) calc(100vw - 58px), (max-width: 1288px) calc((100vw - 116px) / 2), 586px"
                      />
                    </picture>
                    <figcaption>{screenshot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {product.review && (
          <section className="section review-section" aria-labelledby="product-review-heading">
            <div className="container related-resource">
              <div>
                <figure className="review-quote">
                  <p className="eyebrow" id="product-review-heading">
                    Shopify App Store review
                  </p>
                  <p>{product.review.context}</p>
                  <blockquote cite={product.review.sourceUrl}>
                    <p>“{product.review.quote}”</p>
                  </blockquote>
                  <figcaption>
                    <span>{`${product.review.merchant}, ${product.review.location}`}</span>
                    {" · "}
                    <span>{`Rated ${product.review.rating} out of 5`}</span>
                    {" · "}
                    <time dateTime={product.review.dateIso}>{product.review.date}</time>
                  </figcaption>
                </figure>
                <p>
                  {`${product.review.total} reviews on the Shopify App Store, ${product.review.totalSummary}. Checked on `}
                  <time dateTime={product.review.checkedIso}>{product.review.checked}</time>.
                </p>
              </div>
              <a className="button button-secondary" href={product.review.sourceUrl}>
                Read all {product.review.total} on the App Store
              </a>
            </div>
          </section>
        )}

        <section className="section" id="packages">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Plans, pricing, and availability</p>
                <h2>
                  {product.plans.length > 0
                    ? "Plans differ by how many offers you run"
                    : "Plans will be published before launch"}
                </h2>
              </div>
              <p>
                {product.plans.length > 0
                  ? "Every plan has the same standard campaign types. Prices do not grow with your orders."
                  : "The limits are in the answers below, so you can check the fit now."}
              </p>
            </div>
            {product.plans.length > 0 && <PricingGrid plans={product.plans} />}
            <p className="pricing-note">{product.pricingNote}</p>
            {product.slug === "multitier-discounts" && (
              <p className="pricing-note">
                Looking for a free app?{" "}
                <Link href="/resources/free-shopify-discount-apps">
                  Compare the Free plan with nine other free discount apps
                </Link>
              </p>
            )}
            {product.policies && (
              <p className="pricing-note">
                Before you install:{" "}
                {product.policies.map((policy, index) => (
                  <span key={policy.href}>
                    {index > 0 && " · "}
                    <Link href={policy.href}>{policy.label}</Link>
                  </span>
                ))}
              </p>
            )}
          </div>
        </section>

        <section className="section section-soft">
          <div className="container faq-layout">
            <div>
              <p className="eyebrow">Frequently asked questions</p>
              <h2>Useful answers before the next step</h2>
            </div>
            <div className="faq-list">
              {product.faq.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {product.resource && (
          <section className="section">
            <div className="container related-resource">
              <div>
                <p className="eyebrow">Related guide</p>
                <h2>{product.resource.title}</h2>
                <p>{product.resource.description}</p>
              </div>
              <Link
                className="button button-secondary"
                href={product.resource.href}
              >
                {product.resource.linkLabel}
              </Link>
            </div>
          </section>
        )}

        <section className={`closing-cta accent-${product.accent}`}>
          <div className="container closing-cta-inner">
            <div>
              <p className="eyebrow">Next step</p>
              <h2>
                {isInstallAction
                  ? `Install ${product.name} from Shopify.`
                  : `Get a ${product.name} launch update.`}
              </h2>
              <p>
                {isInstallAction
                  ? "Use the official App Store listing to install. If the fit is unclear, share the store context for an honest answer first."
                  : "Share the workflow you are trying to improve and MerchantCanvas will follow up as the release path becomes available."}
              </p>
            </div>
            <div className="closing-cta-actions">
              <TrackedLink
                href={actionHref}
                className="button button-primary"
                eventName={
                  isInstallAction ? "install_intent" : "contact_intent"
                }
                eventData={{
                  product: product.slug,
                  placement: "product_close",
                  ...(isInstallAction
                    ? { destination: "shopify_app_store" }
                    : {}),
                }}
              >
                {product.primaryAction}
              </TrackedLink>
              {isInstallAction && (
                <TrackedLink
                  href={`/contact?product=${product.slug}&intent=fit-check`}
                  className="text-link"
                  eventName="contact_intent"
                  eventData={{
                    product: product.slug,
                    placement: "product_close_secondary",
                  }}
                >
                  Ask a fit question <span aria-hidden="true">→</span>
                </TrackedLink>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function ExampleCart({ cart }: { cart: NonNullable<Product["exampleCart"]> }) {
  return (
    <div className="product-visual">
      <div className="visual-header">
        <span>{cart.offer}</span>
        <span>Example cart</span>
      </div>
      <dl className="visual-cart">
        {cart.rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>
              {row.was && (
                <>
                  <del>{row.was}</del>{" "}
                </>
              )}
              {row.price}
            </dd>
          </div>
        ))}
        <div className="visual-cart-total">
          <dt>Shopper pays</dt>
          <dd>{cart.total}</dd>
        </div>
      </dl>
      <p>{cart.note}</p>
    </div>
  );
}

function ProductWorkflowVisual({ product }: { product: Product }) {
  const labels = product.workflowLabels;

  return (
    <div
      className="product-visual"
      role="img"
      aria-label={`${product.name} workflow`}
    >
      <div className="visual-header">
        <span>{product.category}</span>
        <span>01—04</span>
      </div>
      <div className="visual-route">
        {labels.map((label, index) => (
          <div key={label}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{label}</strong>
          </div>
        ))}
      </div>
      <p>One focused path. Clear merchant decisions. Shopify stays central.</p>
    </div>
  );
}
