import { Helmet } from "react-helmet-async";

const AppHelmet = ({
  title = "Deep Store | Your One-Stop Shop",
  description = "Deep Store offers the best products online at unbeatable prices. Shop electronics, fashion, beauty, and more!",
  path,
  image,
  noIndex = false,
}) => {
  const baseURL = "https://deepstore.com";
  const fullURL = `${baseURL}${path || ""}`;
  const defaultImage = `${baseURL}/default-og.jpg`;

  return (
    <Helmet>
      {/* =================
          BASIC SEO
      ================= */}
      <title>{title}</title>
      <meta name="description" content={description} />

      <meta
        name="keywords"
        content="ecommerce, online shop, electronics, fashion, home goods, quality products, best prices, fast delivery, secure checkout"
      />
      <meta name="author" content="Deep Store" />

      {/* =================
          ROBOTS CONTROL
      ================= */}
      <meta
        name="robots"
        content={noIndex ? "noindex, nofollow" : "index, follow"}
      />

      {/* =================
          MOBILE
      ================= */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      {/* FAVICON */}
      <link rel="icon" href="/icon2.png" />

      {/* =================
          OPEN GRAPH
      ================= */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image || defaultImage} />
      <meta property="og:url" content={fullURL} />

      {/* =================
          TWITTER CARD
      ================= */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image || defaultImage} />

      {/* =================
          CANONICAL (only for index pages)
      ================= */}
      {!noIndex && <link rel="canonical" href={fullURL} />}
    </Helmet>
  );
};

export default AppHelmet;
