import { Helmet } from "react-helmet-async";

const AppHelmet = ({
  //title = "Deep Store – Buy Quality Products Online",
  title = "Deep Store | Your One-Stop Shop",
  description = "Deep Store offers the best products online at unbeatable prices. Shop electronics, fashion, home goods, and more!",
  //url = "https://deepstore.com",
  path,
  image,
}) => {
  const baseURL = "https://deepstore.com";
  const fullURL = `${baseURL}${path || ""}`;
  const defaultImage = `${baseURL}/default-og.jpg`;

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="keywords"
        content="ecommerce, online shop, electronics, fashion, home goods, quality products, best prices, Fast delivery, secure checkout"
      />
      <meta name="author" content="Deep Store" />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      {/* Favicon */}
      {/* <link rel="icon" href="/icon.png" /> */}

      <link rel="icon" href="/icon2.png" />

      {/* <link rel="icon" href="/favicon.ico" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link
        rel="icon"
        type="image/png"
        sizes="96x96"
        href="/favicon-96x96.png"
      />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/apple-touch-icon.png"
      />
      <link rel="manifest" href="/site.webmanifest" /> */}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image || defaultImage} />
      <meta property="og:url" content={fullURL} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image || defaultImage} />

      {/* Canonical */}
      <link rel="canonical" href={fullURL} />
    </Helmet>
  );
};

export default AppHelmet;

/* import React from "react";
import { Helmet } from "react-helmet";


 * Props:
 *  - title: string
 *  - description: string
 *  - path: string (current path, e.g., "/about")
 *  - image: string (OG/Twitter image)
 *  - type: string ("website" | "product" | "faq")
 *  - data: object (product data, faq array, or organization info)

const AppHelmet = ({
  title = "Deep Store | Your One-Stop Shop",
  description = "Deep Store offers the best products online with unbeatable deals.",
  path = "/",
  image = "https://deepstore.com/default-og-image.jpg",
  type = "website",
  data = null
}) => {
  const currentURL = window.location.href;

  // JSON-LD structured data
  let jsonLD = null;

  if (type === "product" && data) {
    jsonLD = {
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": data.name,
      "image": data.images?.map(img => img.url),
      "description": data.description,
      "sku": data.id,
      "category": data.category,
      "offers": {
        "@type": "Offer",
        "url": `${currentURL}`,
        "priceCurrency": "BDT",
        "price": data.price,
        "availability": data.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
      },
      "aggregateRating": data.ratings ? {
        "@type": "AggregateRating",
        "ratingValue": data.ratings,
        "reviewCount": data.reviews?.length || 0
      } : undefined,
      "review": data.reviews?.map(r => ({
        "@type": "Review",
        "author": { "@type": "Person", "name": r.reviewer?.user_name || "Anonymous" },
        "reviewRating": { "@type": "Rating", "ratingValue": r.rating, "bestRating": 5 },
        "reviewBody": r.comment,
        "datePublished": r.created_at
      }))
    };
  } else if (type === "faq" && data) {
    jsonLD = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": data.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };
  } else if (type === "organization" && data) {
    jsonLD = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": data.name || "Deep Store",
      "url": currentURL,
      "logo": data.logo || "https://deepstore.com/logo.png",
      "contactPoint": data.contactPoint
    };
  }

  return (
    <Helmet>
      == Basic SEO
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />

      == Canonical
      <link rel="canonical" href={currentURL} />

      == Open Graph
      <meta property="og:type" content={type === "product" ? "product" : "website"} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={currentURL} />

      == Twitter Card
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      == JSON-LD
      {jsonLD && <script type="application/ld+json">{JSON.stringify(jsonLD)}</script>}
    </Helmet>
  );
};

export default AppHelmet;

== About Page / Contact Page
<AppHelmet
  title="About Deep Store | Who We Are"
  description="Learn about Deep Store, our mission, and values."
  type="organization"
  data={{
    name: "Deep Store",
    logo: "https://deepstore.com/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      "telephone": "+880123456789",
      "contactType": "Customer Support",
      "email": "support@deepstore.com"
    }
  }}
/>

== FAQ Page
<AppHelmet
  title="FAQs | Deep Store"
  description="Find answers to the most frequently asked questions about Deep Store."
  type="faq"
  data={[
    { question: "How can I track my order?", answer: "Login and check Orders section." },
    { question: "Which payment methods are accepted?", answer: "Credit cards, PayPal, Bkash." }
  ]}
/>

== Product Page
<AppHelmet
  title={`${product.name} | Deep Store`}
  description={product.description}
  image={product.images?.[0]?.url}
  type="product"
  data={product}
/>
*/
