export const buildSEO = ({
  type = "default",
  title,
  description,
  category,
  search,
  product,
  path = "/",
  page = 1,
}) => {
  let seo = {
    title: "Deep Store",
    description: "Deep Store offers the best products online.",
    path,
    noIndex: false,
  };

  // ===================
  // PRODUCT DETAIL PAGE
  // ===================
  if (type === "product" && product) {
    return {
      title: `${product.name} | Deep Store`,
      description:
        product.description?.slice(0, 150) ||
        "Buy this product at the best price on Deep Store.",
      path: `/product/${product.id}`, // unique canonical
      noIndex: false,
    };
  }

  // =================
  // PRODUCT LIST PAGE
  // =================
  if (type === "products") {
    // Search
    if (search) {
      seo.title = `"${search}" Results | Deep Store`;
      seo.description = `Search results for "${search}" at Deep Store. Find the best deals now.`;
      seo.noIndex = true; // don't index search pages
    }

    // Category
    else if (category) {
      seo.title = `${capitalize(category)} Products | Deep Store`;
      seo.description = `Explore the best ${category} products at Deep Store with great deals and fast delivery.`;
      seo.noIndex = false; // filtered pages
    }

    // Default listing
    else {
      seo.title = "All Products | Deep Store";
      seo.description =
        "Browse all products at Deep Store. Find top deals on electronics, fashion, beauty, and more.";
    }

    // Pagination
    if (page > 1) {
      seo.noIndex = true; // don't index page 2+
    }

    // IMPORTANT: canonical ALWAYS clean
    seo.path = "/products";

    return seo;
  }

  // =========
  // BLOG PAGE
  // =========
  if (type === "blog" && title) {
    return {
      title: `${title} | Deep Store Blog`,
      description:
        description?.slice(0, 150) || "Read insightful blogs from Deep Store.",
      path,
      noIndex: false,
    };
  }

  // =======
  // DEFAULT
  // =======
  return {
    title: title || "Deep Store",
    description: description || "Deep Store offers the best products online.",
    path,
    noIndex: false,
  };
};

// helper
const capitalize = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
