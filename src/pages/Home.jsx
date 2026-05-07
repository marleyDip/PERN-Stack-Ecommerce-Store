import HeroSlider from "../components/Home/HeroSlider";
import CategoryGrid from "../components/Home/CategoryGrid";
import ProductSlider from "../components/Home/ProductSlider";
import FeatureSection from "../components/Home/FeatureSection";
import NewsletterSection from "../components/Home/NewsletterSection";

import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import AppHelmet from "../components/AppHelmet";
import { buildHomeSchema } from "../utils/seoSchema";

const Index = () => {
  const location = useLocation();

  const { topRatedProducts, newProducts } = useSelector(
    (state) => state.product,
  );

  // console.log("New Products", newProducts);
  // console.log("Top Rated Products", topRatedProducts);

  const seo = {
    type: "default",
    title: "Deep Store | Your One-Stop Shop for Quality Products Online",
    description:
      "Shop electronics, fashion, beauty, home essentials and more at Deep Store. Get best prices, fast delivery, and trusted quality products.",
    path: location.pathname,
    noIndex: false, // Home page MUST be indexed
  };

  return (
    <>
      {/* ===== SEO & OG tags ===== */}
      <AppHelmet {...seo} schema={buildHomeSchema()} />

      {/* Main Content */}
      <div className="min-h-screen">
        {/* Hero Slider */}
        <HeroSlider />

        <div className="container mx-auto px-4 py-20">
          {/* Category List */}
          <CategoryGrid />

          {/* New Arrivals Products */}
          {newProducts.length > 0 && (
            <ProductSlider title="New Arrivals" products={newProducts} />
          )}

          {/* Top Rated products */}
          {topRatedProducts.length > 0 && (
            <ProductSlider
              title="Top Rated Products"
              products={topRatedProducts}
            />
          )}

          {/* Feature */}
          <FeatureSection />

          {/* Newsletter */}
          <NewsletterSection />
        </div>
      </div>
    </>
  );
};

export default Index;
