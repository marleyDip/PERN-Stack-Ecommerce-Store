import { SEO_CONFIG } from "../lib/seoConfig";

// ====
// Home
// ====
export const buildHomeSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Deep Store",
  url: `${SEO_CONFIG.baseUrl}`,
  // url: "https://deepstore.com",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SEO_CONFIG.baseUrl}/products?search={search_term_string}",
    "query-input": "required name=search_term_string`,
  },
});

// ===============================
// JSON-LD Structured Product Data
// ===============================
export const buildProductSchema = (product) => {
  // const BASE_URL = "https://deepstore.com";
  // const BASE_URL = "https://deep-store-pern.netlify.app/";

  const url = `${SEO_CONFIG.baseUrl}/product/${product.id}`;

  // ===============================
  // Clean Images (never empty)
  // ===============================
  const images =
    product.images && product.images.length > 0
      ? product.images.map((img) => img.url)
      : [SEO_CONFIG.defaultImage];

  // ==============
  // Reviews (safe)
  // ==============
  const structuredReviews =
    product.reviews?.map((r) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: r.reviewer?.user_name || "Anonymous",
      },
      reviewBody: r.comment || "",
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(r.rating || 0),
        bestRating: "5",
      },
      datePublished: r.created_at,
    })) || [];

  // ===================
  // Base Product Schema
  // ===================
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",

    name: product.name,

    image: images,

    description:
      product.description?.slice(0, 300) ||
      "Buy this product best price at Deep Store.",

    sku: String(product.id),

    category: product.category,

    brand: {
      "@type": "Brand",
      name: "Deep Store",
    },

    offers: {
      "@type": "Offer",
      // url: `${BASE_URL}/product/${product.id}`,
      url: url,
      priceCurrency: "BDT",
      price: String(product.price),
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      priceValidUntil: new Date(
        new Date().setFullYear(new Date().getFullYear() + 1),
      ).toISOString(),
    },
  };

  // =========================
  // Add Rating ONLY if exists
  // =========================
  if (product.reviews?.length > 0 && product.ratings) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: String(product.ratings),
      reviewCount: String(product.reviews.length),
    };

    schema.review = structuredReviews;
  }

  return schema;
};

// ============================
// JSON-LD Structured Blog Data
// ============================
export const buildBlogSchema = (blog) => {
  const url = `${SEO_CONFIG.baseUrl}/blog/${blog.slug}`;

  const cleanText = (text) => text?.replace(/<[^>]+>/g, "").slice(0, 150);

  const images =
    blog.images && blog.images.length > 0
      ? blog.images.map((img) => img.url)
      : blog.featured_image?.url
        ? [blog.featured_image.url]
        : [SEO_CONFIG.defaultImage];

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",

    headline: blog.title || "Deep Store Blog",

    description:
      blog.excerpt ||
      cleanText(blog.content) ||
      "Read insightful blogs from Deep Store.",

    image: images,

    keywords: blog.tags?.join(", ") || "",

    articleSection: blog.category || "Blog",

    inLanguage: "en",

    author: {
      "@type": "Person",
      name: blog.author_name || "Deep Store Team",
    },

    publisher: {
      "@type": "Organization",
      name: SEO_CONFIG.siteName,
      logo: {
        "@type": "ImageObject",
        url: SEO_CONFIG.defaultImage,
      },
    },

    datePublished: blog.created_at,
    dateModified: blog.updated_at || blog.created_at,

    wordCount: blog.content ? blog.content.split(/\s+/).length : undefined,

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },

    url: url,
  };
};

// ============================
// JSON-LD structured Team Data
// ============================
export const buildTeamMemberSchema = (member) => {
  const url = `${SEO_CONFIG.baseUrl}/team-member/${member.slug}`;

  const cleanText = (text) => text?.replace(/<[^>]+>/g, "").trim();

  return {
    "@context": "https://schema.org",
    "@type": "Person",

    name: member.name,

    image: member.image?.url || SEO_CONFIG.defaultImage,

    description:
      member.short_bio ||
      cleanText(member.long_bio) ||
      `${member.name} is a ${member.role_name} at Deep Store.`,

    jobTitle: member.role_name,

    url: url,

    worksFor: {
      "@type": "Organization",
      name: "Deep Store",
    },

    sameAs: member.social_links?.filter((s) => s?.url).map((s) => s.url) || [],

    email: member.email || undefined,
    telephone: member.phone || undefined,

    knowsAbout: member.skills || [],
  };
};

// ===============================
// Prepare Structured Contact Data
// ===============================
export const buildContactSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  // "@type": "ContactPage",

  name: "Deep Store",

  url: `${SEO_CONFIG.baseUrl}/contact`,

  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+8801689190142",
      contactType: "customer service",
      email: "dip.akand9899@gmail.com",
      availableLanguage: ["en", "bn"],
      areaServed: "BD",
    },
  ],

  address: {
    "@type": "PostalAddress",
    streetAddress: "Somespur Bazar, Rajapur, Belkuchi",
    addressLocality: "Sirajganj",
    addressRegion: "Rajshahi",
    addressCountry: "BD",
  },

  sameAs: [
    // add real social links
    "https://www.facebook.com/MarleyDip1/",
    "https://www.linkedin.com/in/marleydip/",
    "https://github.com/marleyDip",
  ],
});

/*  const structuredReviews =
    product.reviews?.map((r) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: r.reviewer?.user_name || "Anonymous",
      },
      reviewBody: r.comment,
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
      },
      datePublished: r.created_at,
    })) || [];

  const productStructuredData = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    image: product.images?.map((img) => img.url),
    description: product.description,
    sku: product.id,
    category: product.category,
    offers: {
      "@type": "Offer",
      url: `https://seoshop.com/products/${product.id}`,
      priceCurrency: "BDT",
      price: product.price,
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.ratings,
      reviewCount: product.reviews?.length || 0,
    },
    review: structuredReviews,
  };
*/
