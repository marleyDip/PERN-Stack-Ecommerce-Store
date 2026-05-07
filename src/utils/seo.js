export const buildSEO = ({
  type = "default",
  title,
  description,
  category,
  search,
  product,
  tags,
  excludeTags,
  blog,
  skills,
  excludeSkills,
  roles,
  member,
  path = "/",
  page = 1,
}) => {
  let seo = {
    title: "Deep Store",
    description: "Deep Store offers the best products online.",
    path,
    noIndex: false,
  };

  // =================
  // PRODUCT LIST PAGE
  // =================
  if (type === "products") {
    if (search) {
      return {
        title: `"${search}" Results | Deep Store`,
        description: `Search results for "${search}" at Deep Store.`,
        path: "/products",
        noIndex: true,
      };
    }

    if (category) {
      return {
        title: `${capitalize(category)} Products | Deep Store`,
        description: `Explore the best ${category} products at Deep Store with great deals and fast delivery.`,
        path: `/products?category=${category}`,
        noIndex: false,
      };
    }

    seo.title = "All Products | Deep Store";
    seo.description =
      "Browse all products at Deep Store. Find top deals on electronics, fashion, beauty, and more.";

    if (page > 1) seo.noIndex = true;

    seo.path = "/products";
    return seo;
  }

  // ===================
  // PRODUCT DETAIL PAGE
  // ===================
  if (type === "product" && product) {
    return {
      title: product?.name
        ? `${product.name} | Deep Store`
        : "Deep Store Product",
      // : "Loading Product... | Deep Store",
      description:
        product.description?.slice(0, 150) ||
        "Buy this product at the best price on Deep Store.",
      path: `/product/${product.id}`,
      noIndex: false,
    };
  }

  // ==============
  // BLOG LIST PAGE
  // ==============
  if (type === "blogs") {
    if (tags) {
      const formatted = capitalizeList(tags);

      return {
        title: `${formatted} Blogs | Deep Store`,
        // title: `${tags.split(",").join(" & ")} Blogs | Deep Store`,
        description: `Read blogs related to ${formatted.toLowerCase()} on Deep Store.`,
        path: `/blogs?tags=${formatPath(tags)}`,
        noIndex: false,
      };
    }

    if (excludeTags) {
      const formatted = capitalizeList(excludeTags);

      return {
        title: `Blogs excluding ${formatted} | Deep Store`,
        description: `Browse blogs excluding ${formatted.toLowerCase()} topics.`,
        path: `/blogs?exclude=${formatPath(excludeTags)}`,
        noIndex: true,
      };
    }

    seo.title = "All Blogs | Deep Store";
    seo.description =
      "Explore blogs on tech, eCommerce, products, and insights from Deep Store.";

    if (page > 1) seo.noIndex = true;

    seo.path = "/blogs";
    return seo;
  }

  // ================
  // BLOG DETAIL PAGE
  // ================
  if (type === "blog" && blog) {
    return {
      title: blog.title ? `${blog.title} | Deep Store Blog` : "Deep Store Blog",
      description:
        blog.excerpt ||
        blog.content?.slice(0, 150) ||
        "Read insightful blogs from Deep Store.",
      path: `/blog/${blog.slug}`,
      noIndex: false,
    };
  }

  // =================
  // TEAM MEMBERS LIST
  // =================
  if (type === "team") {
    if (skills) {
      const formatted = capitalizeList(skills);

      return {
        title: `${formatted} Experts | Deep Store`,
        description: `Meet our team skilled in ${formatted.toLowerCase()}.`,
        path: `/team-members?skills=${formatPath(skills)}`,
        noIndex: false,
      };
    }

    if (excludeSkills) {
      const formatted = capitalizeList(excludeSkills);

      return {
        title: `Team excluding ${formatted} | Deep Store`,
        description: `Meet our team excluding those skilled in ${formatted.toLowerCase()} expertise.`,
        path: `/team-members?exclude=${formatPath(excludeSkills)}`,
        noIndex: true,
      };
    }

    if (roles) {
      const formatted = formatRoleSEO(roles);

      return {
        title: `${formatted} Team | Deep Store`,
        description: `Explore our ${formatted.toLowerCase()} at Deep Store. Meet experienced professionals ready to deliver quality work.`,
        path: `/team-members?roles=${formatPath(roles)}`,
        noIndex: false,
      };
    }

    seo.title = "Our Team | Deep Store";
    seo.description =
      "Meet our professional team with expertise in various technologies.";

    if (page > 1) seo.noIndex = true;

    seo.path = "/team-members";
    return seo;
  }

  // ========================
  // TEAM MEMBERS DETAIL PAGE
  // ========================
  if (type === "team-member" && member) {
    return {
      title: `${capitalizeList(member.name)} - ${capitalizeList(member.role_name)} | Deep Store`,
      description:
        member.short_bio ||
        member.long_bio?.replace(/<[^>]+>/g, "").slice(0, 150) ||
        "Meet our team members and their expertise.",
      path: `/team-member/${member.slug}`,
      noIndex: false,
    };
  }

  // =================
  // ABOUT DETAIL PAGE
  // =================
  if (type === "about") {
    return {
      title: "About Deep Store | Who We Are",
      description:
        "Learn about Deep Store, our mission, values, and commitment to delivering the best products and services online.",
      path: "/about",
      noIndex: false,
    };
  }

  // ================
  // FAQs DETAIL PAGE
  // ================
  if (type === "faq") {
    return {
      title: "FAQs | Deep Store",
      description:
        "Find answers to the most frequently asked questions about ordering, shipping, returns, and payments at Deep Store.",
      path: "/faq",
      noIndex: false, // set true if you want noindex
    };
  }

  // ===================
  // CONTACT DETAIL PAGE
  // ===================
  if (type === "contact") {
    return {
      title: "Contact Us | Deep Store",
      description:
        "Get in touch with Deep Store. Find our customer support email, phone number, and address for inquiries and assistance.",
      path: "/contact",
      noIndex: false, // set true if you want noindex.
    };
  }

  // ================
  // CART DETAIL PAGE
  // ================
  if (type === "cart") {
    return {
      title: "Shopping Cart | Deep Store",
      description: "Review your selected items before checkout.",
      path: "/cart",
      noIndex: true, // Prevent search engines from indexing the cart page
    };
  }

  // ===================
  // PAYMENT DETAIL PAGE
  // ===================
  if (type === "payment") {
    return {
      title: "Checkout | Deep Store",
      description: "Secure checkout for your order.",
      path: "/payment",
      noIndex: false,
    };
  }

  // =================
  // ORDER DETAIL PAGE
  // =================
  if (type === "orders") {
    return {
      title: "My Orders | Deep Store",
      description: "View your order history and track your purchases.",
      path: "/orders",
      noIndex: true, // Set to true to prevent indexing of this page by search engines, as it's user-specific and not useful for SEO.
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

// ======
// Helper
// ======
const capitalize = (str) =>
  str
    ? str
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join("-")
    : "";

/* const capitalize = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : ""; */

const capitalizeList = (str) => {
  if (!str) return "";

  const items = str.split(",").map((word) =>
    word
      .trim()
      .split(/[\s-]+/) // split by space OR hyphen
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join("-"),
  );

  return items.length > 1
    ? items.slice(0, -1).join(", ") + " & " + items.slice(-1)
    : items[0];
};

const formatRoleSEO = (str) => {
  if (!str) return "";

  const items = str.split(",").map((role) =>
    role
      .trim()
      .toLowerCase()
      .replace(/\s*&\s*/g, " and ") // & → and
      .replace(/\s*\/\s*/g, " or ") // / → or
      .split(/\s+/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("-"),
  );

  if (items.length === 1) return items[0];

  return items.slice(0, -1).join(", ") + " & " + items.slice(-1);
};

const formatPath = (str) => {
  if (!str) return "";

  return str
    .split(",")
    .map((item) =>
      item
        .trim()
        .toLowerCase()
        .replace(/\s*&\s*/g, "-and-")
        .replace(/\s*\/\s*/g, "-or-")
        .replace(/\s+/g, "-"),
    )
    .join(",");
};

// Simple and Clean
/* const capitalizeList = (str) =>
  str
    ? str
        .split(",")
        .map(
          (word) => word.trim().charAt(0).toUpperCase() + word.trim().slice(1),
        )
        .join(", ")
    : ""; */

/* export const buildSEO = ({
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
      path: `/product/${product.id}`, // keep consistent
      noIndex: false,
    };
  }

  // =================
  // PRODUCT LIST PAGE
  // =================
  if (type === "products") {
    // SEARCH PAGE (no index)
    if (search) {
      return {
        title: `"${search}" Results | Deep Store`,
        description: `Search results for "${search}" at Deep Store.`,
        path: "/products", // canonical clean
        noIndex: true,
      };
    }

    // CATEGORY PAGE (INDEXABLE)
    if (category) {
      return {
        title: `${capitalize(category)} Products | Deep Store`,
        description: `Explore the best ${category} products at Deep Store with great deals and fast delivery.`,
        path: `/products?category=${category}`, // keep canonical UNIQUE
        noIndex: false, // VERY IMPORTANT
      };
    }

    // DEFAULT LIST
    seo.title = "All Products | Deep Store";
    seo.description =
      "Browse all products at Deep Store. Find top deals on electronics, fashion, beauty, and more.";

    // PAGINATION (no index after page 1)
    if (page > 1) {
      seo.noIndex = true;
    }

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
}; */
