export const buildSEO = ({
  type = "default",
  title,
  description,
  category,
  search,
  product,
  path = "/",
}) => {
  // ===================
  // PRODUCT DETAIL PAGE
  // ===================
  if (type === "product" && product) {
    return {
      title: `${product.name} | Deep Store`,
      description:
        product.description?.slice(0, 150) ||
        "Buy this product at the best price on Deep Store.",
      path: `/product/${product.id}`,
    };
  }

  // =================
  // PRODUCT LIST PAGE
  // =================
  if (type === "products") {
    if (search) {
      return {
        title: `"${search}" Results | Deep Store`,
        description: `Search results for "${search}" at Deep Store. Find the best deals now.`,
        path: `/products?search=${search}`,
      };
    }

    if (category) {
      return {
        title: `${capitalize(category)} Products | Deep Store`,
        description: `Explore the best ${category} products at Deep Store with great deals and fast delivery.`,
        path: `/products?category=${category}`,
      };
    }

    return {
      title: "All Products | Deep Store",
      description:
        "Browse all products at Deep Store. Find top deals on electronics, fashion, beauty, and more.",
      path: "/products",
    };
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
    };
  }

  // =======
  // DEFAULT
  // =======
  return {
    title: title || "Deep Store",
    description: description || "Deep Store offers the best products online.",
    path,
  };
};

// helper
const capitalize = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
