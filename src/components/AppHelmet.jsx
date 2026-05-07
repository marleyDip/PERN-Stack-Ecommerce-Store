import { SEO_CONFIG } from "../lib/seoConfig.js";
import { Helmet } from "react-helmet-async";

const AppHelmet = ({
  title = "Deep Store | Your One-Stop Shop",
  description = "Deep Store offers the best products online at unbeatable prices. Shop electronics, fashion, beauty, and more!",
  path = "",
  image,
  type = "website",
  noIndex = false,
  schema, // JSON-LD
  product, // optional product data
  member,
}) => {
  // Clean path (avoid double slashes)
  // const cleanPath = path.startsWith("/") ? path : path ? `/${path}` : "";
  // const fullURL = `${baseURL}${cleanPath}`;

  const fullURL = `${SEO_CONFIG.baseUrl}${path}`;
  const defaultImage = `${SEO_CONFIG.baseUrl}/default-og.jpg`;

  return (
    <Helmet>
      {/* ===== BASIC SEO ===== */}
      <title>{title}</title>
      <meta name="description" content={description} />

      <meta
        name="keywords"
        content="ecommerce, online shop, electronics, fashion, home goods, quality products, best prices, fast delivery, secure checkout"
      />

      <meta name="author" content="Deep Store" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      {/* ===== ROBOTS CONTROL ===== */}
      <meta
        name="robots"
        content={noIndex ? "noindex, nofollow" : "index, follow"}
      />

      {/* ===== CANONICAL ===== */}
      {!noIndex && <link rel="canonical" href={fullURL} />}

      {/* ===== OPEN GRAPH (FACEBOOK/WHATSAPP) ===== */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image || defaultImage} />
      <meta property="og:url" content={fullURL} />

      {/* ===== PRODUCT META (if exists) ===== */}
      {product && (
        <>
          <meta property="product:price:amount" content={product.price} />
          <meta property="product:price:currency" content="BDT" />
          <meta
            property="product:availability"
            content={product.stock > 0 ? "in stock" : "out of stock"}
          />
        </>
      )}

      {/* ===== MEMBER META (if exists) ===== */}
      {member && (
        <>
          <meta
            property="profile:first_name"
            content={member.name?.split(" ")[0]}
          />
          <meta
            property="profile:last_name"
            content={member.name?.split(" ").slice(1).join(" ")}
          />
        </>
      )}

      {/* ===== TWITTER CARD ===== */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image || defaultImage} />

      {/* ===== EXTRA SEO SAFETY ===== */}
      <meta name="theme-color" content="#000000" />

      {/* ===== JSON-LD (NEW) ===== */}
      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
};

export default AppHelmet;
