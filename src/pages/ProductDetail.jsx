import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Plus,
  Minus,
  Loader,
  CheckCircle,
  AlertTriangle,
  XCircle,
  ShoppingBag,
  Home,
  ArrowLeft,
  CircleDollarSign,
  Facebook,
  MessageCircleMore,
  ChevronRight,
} from "lucide-react";
import Lottie from "lottie-react";
import loadingAnimation from "../assets/Empty box.json";
import { toast } from "react-toastify";

import { useEffect, useState, useRef } from "react";
import { useScroll } from "../contexts/ScrollContext";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { fetchProductDetails } from "../store/slices/productSlice";
import { addToCart } from "../store/slices/cartSlice";

import ReviewsContainer from "../components/Products/ReviewsContainer";
import { shareOnFacebook, shareOnWhatsApp } from "../utils/share";

import { buildSEO } from "../utils/seo";
import AppHelmet from "../components/AppHelmet";
import { buildProductSchema } from "../utils/seoSchema";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const location = useLocation();
  const navigateTo = useNavigate();
  const { scrollRef } = useScroll();

  const handleBack = () => {
    // console.log("STATE:", location.state);

    if (location.state?.from) {
      navigateTo(location.state.from);
    } else {
      navigateTo("/products");
      // navigateTo(`/products${location.search}`); // fallback keeps page
    }
  };
  //let product = null;

  const product = useSelector((state) => state.product?.productDetails);
  // console.log("product", product);
  const cart = useSelector((state) => state.cart.cart);
  // console.log("The cart are", cart);
  const { loading, productReviews } = useSelector((state) => state.product);

  const cartItem = cart.find((item) => item.product.id === product?.id);
  // console.log("Total Quantity", cartItem);

  const [selectedImage, setSelectedImage] = useState(0);
  // const [quantity, setQuantity] = useState(1);
  // const [quantity, setQuantity] = useState(cartItem?.quantity ?? 0);
  const [quantity, setQuantity] = useState(0);
  const [activeTab, setActiveTab] = useState("description");

  // =======================================
  // Set initial quantity based on cart item
  // =======================================
  useEffect(() => {
    if (cartItem?.quantity) {
      setQuantity(Math.min(cartItem.quantity, product?.stock || 0));
    } else {
      setQuantity(0);
    }
  }, [cartItem, product]);

  // useEffect(() => {
  //   if (cartItem?.quantity) {
  //     setQuantity(cartItem.quantity);
  //   }
  // }, [cartItem]);

  // ==============================
  // Fetch Product Details on Mount
  // ==============================
  useEffect(() => {
    dispatch(fetchProductDetails(id));
  }, [dispatch, id]);

  // ===================
  // Add to Cart Handler
  // ===================
  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity }));
  };

  // ===============
  // Buy Now Handler
  // ===============
  const handleBuyNow = () => {
    dispatch(addToCart({ product, quantity }));
    navigateTo("/payment");
  };

  // =================
  // Share URL Handler
  // =================
  const handleCopyURL = () => {
    const currentURL = window.location.href;

    navigator.clipboard
      .writeText(currentURL)
      .then(() => {
        toast.success("URL Copied", currentURL);
      })
      .catch((err) => {
        console.error("Failed to copy:", err);
      });
  };

  // current product page
  const productUrl = window.location.href;

  // const maxStock = product?.stock ?? 0;
  // const remainingStock = Math.max(maxStock - quantity, 0);

  //Inside your component
  const maxStock = product.stock; // total stock

  //remaining stock after quantity selection
  const remainingStock = maxStock - quantity;

  // ====================
  // Product Stock Status
  // ====================
  const getStockTitle = () => {
    if (maxStock === 0 || remainingStock === 0) {
      return "Out of Stock";
    }
    if (remainingStock <= 5) {
      return `Hurry! Only ${remainingStock} left`;
    }
    return `${remainingStock} in Stock`; // show original total stock initially
  };

  // =============
  // Sticky Navbar
  // =============
  const lastScrollY = useRef(0);

  const [hideNav, setHideNav] = useState(false);

  useEffect(() => {
    const el = scrollRef?.current;
    if (!el) return;

    const onScroll = () => {
      const currentY = el.scrollTop;

      if (currentY > lastScrollY.current && currentY > 120) {
        setHideNav(true);
      } else {
        setHideNav(false);
      }

      lastScrollY.current = currentY;
    };

    el.addEventListener("scroll", onScroll, { passive: true });

    return () => el.removeEventListener("scroll", onScroll);
  }, [scrollRef]);

  // =======
  // Loading
  // =======
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen gap-2">
        <Loader className="size-10 animate-spin" />

        <p className="text-muted-foreground text-base sm:text-lg font-semibold text-center">
          Product Details...
        </p>
      </div>
    );
  }

  // ===
  // SEO
  // ===
  const seo = buildSEO({
    type: "product",
    product,
  });

  // ==============================
  // Product null, undefined, false
  // ==============================
  if (!product) {
    return (
      <div className="relative min-h-screen pt-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 sm:-translate-y-2/3">
          <div className="text-center flex flex-col items-center px-4">
            {/* Animation */}
            <Lottie
              animationData={loadingAnimation}
              loop
              className="w-60 h-60 sm:w-80 sm:h-80"
            />

            {/* Error Text */}
            <h1 className="-mt-4 mb-2 text-xl sm:text-2xl font-bold text-muted-foreground">
              Product Not Found
            </h1>
            <p className="mb-4 sm:mb-8 text-base sm:text-lg font-medium text-muted-foreground">
              The product you're looking for does not exist.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col-reverse sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                title="Go to homepage"
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                <Home className="w-5 h-5" />
                <span>Go Home</span>
              </Link>

              <button
                title="Go to previous page"
                onClick={() => window.history.back()}
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-secondary text-foreground rounded-lg hover:bg-secondary/80 transition-colors group"
              >
                <ArrowLeft className="w-5 h-5 group-hover:rotate-180 transition-transform duration-200" />
                <span>Go Back</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* ===== SEO & OG tags ===== */}
      <AppHelmet
        key={product?.id}
        {...seo}
        type="product"
        product={product}
        image={product?.images?.[0]?.url}
        schema={buildProductSchema(product)}
      />

      {/* ===== page content ===== */}
      <div className="min-h-screen py-20">
        <div className="container mx-auto px-4 py-8 md:py-16">
          {/* ===== Nav bar ===== */}
          <nav
            aria-label="Breadcrumb"
            className={`sticky top-16 z-40 transition-transform duration-300 ease-in-out ${hideNav ? "-translate-y-full" : "translate-y-2"}`}
          >
            <div className="flex items-center justify-center mb-6 sm:mb-8 space-x-2.5 text-sm text-muted-foreground font-semibold border-2 border-border p-2 rounded-2xl shadow-md w-fit bg-background/70 backdrop-blur-md">
              {/* Home page */}
              <Link to="/" aria-label="Home" className="hover:text-foreground">
                <Home size={18} />
              </Link>

              <ChevronRight size={16} className="text-primary" />

              {/* Products Page */}
              {/* <Link
                // to="/products"
                to={`/products${location.search}`}
                className="hover:text-foreground relative overflow-hidden group focus:outline-none"
              > */}

              <button
                onClick={handleBack}
                className="hover:text-foreground relative overflow-hidden group focus:outline-none"
              >
                <span className="block group-hover:-translate-y-full group-focus:-translate-y-full transition-transform duration-300">
                  Products
                </span>

                <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] group-focus:translate-y-[-100%] transition-transform duration-300">
                  Products
                </span>
              </button>

              <ChevronRight size={16} className="text-primary" />

              {/* Product Page with specific Tag */}
              <Link
                to={`/products?category=${product.category_slug}`}
                className="hover:text-foreground font-medium transition-colors relative overflow-hidden group focus:outline-none"
              >
                <span className="block group-hover:-translate-y-full group-focus:-translate-y-full transition-transform duration-300 capitalize">
                  {product.category_name}
                </span>

                <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] group-focus:translate-y-[-100%] transition-transform duration-300">
                  {product.category_name
                    ?.split(" ")
                    .map((w) =>
                      w === "&" ? "&" : w[0].toUpperCase() + w.slice(1),
                    )
                    .join(" ")}
                </span>
              </Link>
            </div>
          </nav>

          {/* ===== Product Image & Details ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 mb-6 sm:mb-8 lg:mb-16">
            {/* ===== Product main & Thumbnail Images ===== */}
            <div>
              {/* Main Image */}
              <div className="glass-card p-3 sm:p-4 mb-3 sm:mb-4">
                {product.images?.length > 0 ? (
                  <img
                    src={product.images[selectedImage]?.url}
                    alt={product.name}
                    className="w-full h-64 sm:h-80 lg:h-96 object-fill rounded-lg shadow-lg"
                  />
                ) : (
                  <div className="glass-card h-64 sm:h-80 lg:h-[418px] animate-pulse shadow-lg flex items-center justify-center">
                    <span className="text-gray-400 dark:text-gray-500 font-semibold">
                      No Product Image Uploaded
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnail Images */}
              {/* <div className="flex gap-2 overflow-x-auto sm:overflow-visible p-2 sm:pb-2"> */}
              <div className="flex flex-wrap justify-center sm:justify-start gap-3 pt-2">
                {product.images?.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? "border-primary scale-105 active:scale-95 -translate-y-1 transition-transform duration-200"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={image?.url}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* ===== Product Badges, Name, Ratings, Price, Category & Availability, Quantity & Add To Card & Wishlist & Share ===== */}
            <div>
              <div className="mb-4">
                {/* ===== Product Badges ===== */}
                <div className="flex space-x-2 mb-4">
                  {/* New Product */}
                  {new Date() - new Date(product.created_at) <
                    30 * 24 * 60 * 60 * 1000 && (
                    <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded">
                      NEW
                    </span>
                  )}

                  {/* Top Rated Product */}
                  {product.ratings >= 4 && (
                    <span className="px-2 py-1 bg-gradient-to-r from-yellow-400 to-rose-500 text-xs sm:text-sm font-semibold rounded animate-border">
                      TOP RATED
                    </span>
                  )}
                </div>

                {/* Product Name */}
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                  {product.name}
                </h1>

                {/* ===== Product Ratings ===== */}
                <div className="flex items-center space-x-4 mb-4">
                  {/* Ratings Star */}
                  <div className="flex items-center  space-x-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.ratings)
                            ? "text-yellow-400 fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Details */}
                  <span className="p-1 text-sm font-semibold rounded-full bg-amber-400/15 text-amber-500 border-amber-400/60 dark:bg-yellow-400/15 dark:text-yellow-400 border dark:border-yellow-400/30 shadow-sm">
                    {Number(product.ratings || 0).toFixed(1)}
                  </span>

                  {/* Review Count */}
                  <span className="text-muted-foreground">
                    ({productReviews?.length}) review
                    {productReviews?.length !== 1 ? "s" : ""}
                  </span>
                </div>

                {/* Product Price */}
                <div className="flex items-center space-x-4 mb-6">
                  <span className="text-xl sm:text-2xl font-bold text-primary">
                    {Number(product.price).toLocaleString("en-BD", {
                      style: "currency",
                      currency: "BDT",
                    })}
                  </span>
                </div>

                {/* ===== Product Category & Availability ===== */}
                <div className="flex items-center space-x-4 mb-6">
                  {/* Product Category */}
                  <span className="relative inline-flex items-center px-3 py-1 text-xs sm:text-sm font-semibold rounded-full overflow-hidden">
                    {/* Animated Gradient Border */}
                    <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-border" />

                    {/* Inner Glass */}
                    <span className="relative z-10 flex items-center gap-1.5 px-3 py-1 rounded-full capitalize">
                      <ShoppingBag size={14} /> {product.category_name}
                    </span>
                  </span>

                  {/* Product Availability */}
                  <span
                    className={`relative inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-semibold bg-background border overflow-hidden`}
                  >
                    {/* Animated Border */}
                    <span
                      className={`absolute inset-0 rounded-full bg-gradient-to-r ${
                        product.stock > 5
                          ? "from-green-400 via-emerald-500 to-green-600"
                          : product.stock > 0
                            ? "from-yellow-400 via-orange-500 to-orange-600"
                            : "from-red-400 via-rose-500 to-red-600"
                      } animate-border`}
                    />

                    {/* Inner Content */}
                    <span className="relative z-10 flex items-center gap-1.5 px-3 py-1 rounded-full">
                      {product.stock > 5 && <CheckCircle size={14} />}
                      {product.stock > 0 && product.stock < 5 && (
                        <AlertTriangle size={14} />
                      )}
                      {product.stock === 0 && <XCircle size={14} />}

                      {product.stock > 5
                        ? "In Stock"
                        : product.stock > 0
                          ? "Limited Stock"
                          : "Out of Stock"}
                    </span>
                  </span>
                </div>

                {/* ===== Product Quantity Controls, Add To Card & Buy Now, Wishlist & Share ===== */}
                <div className="glass-card p-6 mb-6">
                  {/* ===== Decrease, Quantity, Increase ===== */}
                  <div className="flex items-center space-x-4 sm:space-x-4 mb-6">
                    <span className="text-sm sm:text-lg font-semibold">
                      Quantity:
                    </span>

                    <div className="flex items-center space-x-0 sm:space-x-3">
                      {/* Decrease Quantity Button */}
                      <button
                        disabled={quantity <= 0}
                        onClick={() => setQuantity(Math.max(0, quantity - 1))}
                        className="p-2 glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Minus className="w-4 h-4" />
                      </button>

                      {/* Product Quantity */}
                      <span
                        className={`w-12 text-center font-semibold text-lg ${
                          product.stock === 0 || quantity === 0
                            ? "opacity-50"
                            : "opacity-100"
                        }`}
                      >
                        {quantity}
                      </span>

                      {/* Increase Quantity Button */}
                      <button
                        disabled={
                          quantity >= product.stock || product.stock === 0
                        }
                        onClick={() => {
                          if (quantity < product.stock) {
                            setQuantity((prev) => prev + 1);
                          }
                        }}
                        className="p-2 glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <h2
                      className={`text-sm sm:text-base font-semibold transition-colors duration-300 ${
                        remainingStock === 0 || maxStock === 0
                          ? "text-red-500"
                          : remainingStock <= 5
                            ? "text-yellow-600"
                            : "text-green-500"
                      }`}
                    >
                      {getStockTitle()}
                    </h2>
                  </div>

                  {/* ===== Add To Cart & Buy Now ===== */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Add To Cart */}
                    <button
                      disabled={product.stock === 0 || quantity === 0}
                      onClick={handleAddToCart}
                      className="flex items-center justify-center space-x-2 py-3 gradient-primary text-primary-foreground rounded-lg hover:glow-on-hover animate-smooth font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      <span>Add to Cart</span>
                    </button>

                    {/* Buy Now */}
                    <button
                      disabled={product.stock === 0 || quantity === 0}
                      onClick={handleBuyNow}
                      className="flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-green-800 to-green-600 hover:from-green-600 hover:to-green-950 border border-border rounded-lg hover:glow-on-hover animate-smooth font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <CircleDollarSign className="w-5 h-5" />
                      <span>Buy Now</span>
                    </button>
                  </div>

                  {/* ===== Wishlist & Share ===== */}
                  <div className="mt-4 flex items-center justify-center sm:justify-start space-x-3 sm:space-x-6">
                    {/* Wishlist */}
                    <button className="flex items-center gap-2 rounded-lg p-2 sm:p-0 text-muted-foreground hover:text-primary transition group">
                      <Heart className="w-5 h-5 group-hover:scale-110 active:scale-95 transition-transform duration-200" />
                      <span className="hidden sm:inline">Add to Wishlist</span>
                    </button>

                    {/* Copy / Share */}
                    <button
                      onClick={handleCopyURL}
                      className="flex items-center gap-2 rounded-lg p-2 sm:p-0 text-muted-foreground hover:text-primary transition group"
                    >
                      <Share2 className="w-5 h-5 group-hover:scale-110 active:scale-95 transition-transform duration-200" />
                      <span className="hidden sm:inline">Share</span>
                    </button>

                    {/* Facebook */}
                    <button
                      //onClick={() => shareOnFacebook(productUrl)}
                      //onClick={handleNativeShare}
                      onClick={() =>
                        shareOnFacebook({
                          title: product.name,
                          text: "Check out this product",
                          url: productUrl,
                        })
                      }
                      className="flex items-center gap-2 rounded-lg p-2 sm:p-0 text-muted-foreground hover:text-primary transition group"
                    >
                      <Facebook className="w-5 h-5 group-hover:scale-110 active:scale-95 transition-transform duration-200" />
                      <span className="hidden sm:inline">Facebook</span>
                    </button>

                    {/* WhatsApp */}
                    <button
                      title="WhatsApp"
                      onClick={() =>
                        shareOnWhatsApp(
                          productUrl,
                          `Check this product: ${product.name}`,
                        )
                      }
                      className="flex items-center gap-2 rounded-lg p-2 sm:p-0 text-muted-foreground hover:text-primary transition group"
                    >
                      <MessageCircleMore className="w-5 h-5 group-hover:scale-110 active:scale-95 transition-transform duration-200" />
                      <span className="hidden sm:inline">WhatsApp</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== Product Description & Reviews ===== */}
          <div className="glass-panel w-full">
            {/* Tab Navigation */}
            <div className="flex border-b border-[hsla(var(--glass-border))]">
              {["description", "reviews"].map((tab) => {
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-4 font-medium capitalize transition-all ${
                      activeTab === tab
                        ? "text-primary border-b-2 border-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="p-2 sm:p-6">
              {/* Product Description */}
              {activeTab === "description" && (
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4 prose">
                    Product Description
                  </h3>

                  <div
                    className="prose prose-sm sm:prose-base prose-a:text-indigo-600 prose-a:underline prose-a:underline-offset-4 hover:prose-a:text-indigo-700 prose-li:text-gray-800 dark:prose-li:text-gray-300 prose-ul:li:marker:text-indigo-500 prose-ol:li:marker:text-red-500 prose-strong:text-primary sm:text-justify xl:text-left max-w-none text-black dark:text-gray-200 leading-relaxed dark:prose-invert"
                    dangerouslySetInnerHTML={{ __html: product.description }}
                  />

                  {/* <p className="text-muted-foreground leading-relaxed sm:text-justify xl:text-left">
                    {product.description}
                  </p> */}
                </div>
              )}

              {/* Product Reviews */}
              {activeTab === "reviews" && (
                <>
                  <ReviewsContainer
                    product={product}
                    productReviews={productReviews}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;

/* Meta Tag og
      {product && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": product.name,
            "image": product.images?.map(img => img.url),
            "description": product.description,
            "sku": product.id,
            "category": product.category,
            "offers": {
              "@type": "Offer",
              "url": `${frontendURL}/products/${product.id}`,
              "priceCurrency": "BDT",
              "price": product.price,
              "availability": product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": product.ratings,
              "reviewCount": product.reviews?.length || 0
            },
            "review": product.reviews?.map(r => ({
              "@type": "Review",
              "author": { "@type": "Person", "name": r.reviewer?.user_name || "Anonymous" },
              "reviewRating": { "@type": "Rating", "ratingValue": r.rating, "bestRating": 5 },
              "reviewBody": r.comment,
              "datePublished": r.created_at
            }))
          })}
        </script>
      )}

    </div>
  );
};

export default ProductPage;
*/

/* {id: 'f12b37b9-bec9-4286-a26c-2d861c051f69', name: 'Kids & Baby Set 3', description: 'A "Kids & Baby" description covers early human dev…provide guidance for parents on stages and care. ', price: '37500.00', category: 'Kids & Baby', …}

  category:"Kids & Baby"

  created_at:"2025-12-19T17:43:24.619Z"

  created_by: "55764bc0-7bb6-4c60-8a4d-c7d7c91c1fff"

  description: "A \"Kids & Baby\" description covers early human development, from newborns (birth to ~3 months) to infants (up to 1 year) and toddlers (1-3 years), focusing on rapid physical growth, motor skills (lifting head, walking), cognitive leaps (thinking, talking), social-emotional bonding, and key milestones like feeding, sleeping, and potty training, using adjectives like adorable, observant, giggly, sweet to capture their essence and provide guidance for parents on stages and care. "

  id: "f12b37b9-bec9-4286-a26c-2d861c051f69"

  images: [{…}]

  name: "Kids & Baby Set 3"

  price: "37500.00"

  ratings: "4.00"

  reviews: [{…}] Array(1)
    0:
      comment: "Wow fine"

      rating: 4

      review_id: "f8e16b0b-0627-45f9-b1c7-266952d6fcbb"

      reviewer:
          user_id: "55764bc0-7bb6-4c60-8a4d-c7d7c91c1fff"

          user_image: { url: 'https://res.cloudinary.com/df4biggtk/image/upload/…4c60-8a4d-c7d7c91c1fff/safian_hasan_dip-45449.jpg', public_id: 'Ecommerce_Store/Profile_Pictures/55764bc0-7bb6-4c60-8a4d-c7d7c91c1fff/safian_hasan_dip-45449'}

          user_name:"Safian Hasan Dip"

  stock: 1
*/

/* START
    ↓
  Loading? → YES → show Loading
    ↓ NO
  Product exists? → NO → show Not Found
    ↓ YES
  Show product page

  if (!product)

    product === null ✔
    product === undefined ✔
    product === false ✔
*/

/* useEffect(() => {
    if (!product) return;

    if (cartItem) {
      // If already in cart → use cart quantity
      setQuantity(cartItem.quantity);
    } else {
      // If not in cart → start from 1
      setQuantity(product.stock > 0 ? 1 : 0);
    }
  }, [product, cartItem]);

  const getStockTitle = (stock) => {
    if (stock === 0) return "Out of Stock";
    if (stock > 0 && stock <= 5) return `Hurry! Only ${stock} left`;
    return `${stock} in Stock`;
  };

  <button onClick={() => {
    if (quantity < product.stock)
      setQuantity(quantity + 1);
  }}/>

  <button
    disabled={product.stock === 0}
    onClick={() => setQuantity(quantity + 1)}
  >
    <Plus className="w-4 h-4" />
  </button>

  <h2
    className={`font-semibold ${
      product.stock === 0
        ? "text-red-500"
        : product.stock <= 5
        ? "text-yellow-600"
        : "text-green-500"
    }`}
  >
    {getStockTitle()}
  </h2>

  <span className="px-2 py-1 text-sm font-semibold rounded-full bg-secondary text-foreground border border-border">
      {Number(product.ratings || 0).toFixed(1)}
  </span>
*/

/* useParams() => You use the useParams() hook in React Router when you need to extract dynamic values that are part of the URL path itself.
  This is ideal for building dynamic routes where the content of a page changes based on an identifier in the URL, such as a user ID, product ID, or blog post slug.

Key Concepts:
  = Route Parameters are dynamic segments of the URL path, defined with a colon (:) in the route configuration. For example, in the path /users/:id, :id is the route parameter.

  = useParams Hook is a function provided by the react-router-dom library that returns an object containing these key-value pairs from the current URL.

Use useParams in scenarios like:
  = Displaying a Single Item: Accessing a specific blog post, product detail, or user profile (e.g., /products/42 where 42 is the productId).

  = Fetching Specific Data: Using the extracted parameter (e.g., the id) to make an API call within a useEffect hook to fetch relevant data for that specific resource.

  = Maintaining Consistent Layouts: Rendering the same component with a consistent style but varying content depending on the dynamic URL segment.

Example Usage
To use useParams, you must first define a route with a dynamic segment in your routing setup
*/

/* useLocation() => The useLocation() hook is a core feature of React Router DOM that provides access to the current location object, which represents the current URL in the browser.
    This object updates whenever the URL changes, making it useful for triggering side effects (like analytics page views) or accessing URL details such as query parameters or passed state.

How to Use useLocation()
  To use the hook, you must first ensure that your component is rendered within the context of a BrowserRouter (or another Router type) in your application's component tree.

The location Object Properties
The location object returned by the hook is immutable and contains several useful properties:

  = pathname: A string representing the path of the URL (e.g., /products/123).

  = search: A string representing the URL's query parameters, starting with a ? (e.g., ?category=electronics&sort=price).

  = hash: A string representing the URL's hash portion, starting with a # (e.g., #section-2).

  = state: An object containing any state data that was passed to the route using the Link component or navigate function.

  = key: A unique key for the location, useful for specific navigation logic.

Accessing Query Parameters:
You can easily access and parse query parameters from the search property using the built-in URLSearchParams API.

import { useLocation } from 'react-router-dom';

function ProductList() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get('category');
  const page = queryParams.get('page');

  return (
    <div>
      <h1>Products in {category || 'all'} category</h1>
      <p>Current page: {page || '1'}</p>
    </div>
  );
}
*/

/* <div className="relative inline-flex w-[80px] h-4">

      <div className="absolute inset-0 flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="w-4 h-4 text-gray-300" />
        ))}
      </div>

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${(Number(product.ratings) / 5) * 100}%` }}
      >
        <div className="flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 text-yellow-400 fill-current"
            />
          ))}
        </div>
      </div>
    </div>
*/

/*  <span
      className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold shadow-sm transition-transform duration-200 hover:scale-105 active:scale-95 ${
        product.stock > 5
          ? "bg-gradient-to-r from-green-400 to-emerald-600 text-white animate-pulse duration-400"
          : product.stock > 0
          ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900"
          : "bg-gradient-to-r from-red-400 to-rose-600 text-white"
      }`}
    >
      {product.stock > 5
        ? "In Stock"
        : product.stock > 0
        ? "Limited Stock"
        : "Out of Stock"}
</span>
*/

/* <span
    className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold shadow-md transition-all duration-300${
      product.stock > 5
        ? "bg-gradient-to-r from-green-400 via-emerald-500 to-green-600 text-white"
        : product.stock > 0
        ? "bg-gradient-to-r from-yellow-400 via-orange-500 to-orange-600 text-gray-900 animate-pulse"
        : "bg-gradient-to-r from-red-400 via-rose-500 to-red-600 text-white"
    }`}
  >
    <span
      className={`w-2 h-2 rounded-full ${
        product.stock > 5
          ? "bg-white"
          : product.stock > 0
          ? "bg-gray-900"
          : "bg-white"
      }`}
    />

    {product.stock > 5
      ? "In Stock"
      : product.stock > 0
      ? "Limited Stock"
      : "Out of Stock"}
</span>
*/

/* <span className="px-3 py-1 text-sm font-semibold rounded text-white bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
    Category: {product.category}
</span>

<span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs sm:text-sm font-semibold rounded-full text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-md transition-transform hover:scale-105"
            >
    <Tag size={14} />
    {product.category}
</span>

const rating = Math.min(5, Math.max(0, Number(product.ratings) || 0));
*/

/* <ul className="space-y-1 text-muted-foreground text-sm sm:text-justify xl:text-left">
    {product.description
      ?.replace(/\s+/g, " ") // remove extra spaces & line breaks
      .trim()
      ?.match(/[^.!?]+[.!?]?/g) // sentence MUST end with punctuation
      ?.map((sentence, index) => (
        <li key={index} className="flex gap-2">
          <span className="font-semibold">{index + 1})</span>
          <span>{sentence.trim()}</span>
        </li>
      ))}
  </ul>

  <ul className="space-y-1 text-muted-foreground text-sm sm:text-justify xl:text-left">
    {product.description
      ?.replace(/\s+/g, " ") // remove extra spaces & line breaks
      .trim()
      ?.split(/[.!?]/) // split into sentences
      .filter(Boolean)
      ?.map((sentence, index) => (
        <li key={index} className="flex gap-2">
          <span className="font-semibold">{index + 1})</span>
          <span>{sentence.trim()}</span>
        </li>
      ))}
  </ul>
*/

/*  <button
      disabled={
        product.stock === 0 ||
        quantity >=
          (product.stock > 0 && product.stock < 5
            ? 5
            : product.stock)
      }
      onClick={() => {
        const maxQty =
          product.stock > 0 && product.stock < 5
            ? 5
            : product.stock;
        if (quantity < maxQty) setQuantity(quantity + 1);
      }}
      className="p-2 glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <Plus className="w-4 h-4" />
    </button>
*/

/* <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-6">
  <span className="text-lg font-medium mb-2 sm:mb-0">
    Quantity:
  </span>

  <div className="flex items-center space-x-3">
    <button>
      <Minus className="w-4 h-4" />
    </button>

    <span>
      {quantity}
    </span>

    <button>
      <Plus className="w-4 h-4" />
    </button>
  </div>

  <h2
    className={`mt-2 sm:mt-0 sm:pl-6 font-semibold transition-colors duration-300
      ${
        remainingStock === 0
          ? "text-red-500"
          : remainingStock <= 5
          ? "text-yellow-600"
          : "text-green-500"
      }
    `}
  >
    {getStockTitle()}
  </h2>
</div>
*/

/* <div className="mb-6">
    //Quantity row (ALWAYS inline)
    <div className="flex items-center space-x-4">
      <span className="text-lg font-medium">Quantity:</span>

      <div className="flex items-center space-x-3">
        <button>
          <Minus className="w-4 h-4" />
        </button>

        <span>
          {quantity}
        </span>

        <button>
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>

    //Stock title (BELOW on mobile, right on desktop)
    <h2
      className={`mt-2 sm:mt-0 sm:ml-[120px] font-semibold transition-colors duration-300${
        remainingStock === 0
          ? "text-red-500"
          : remainingStock <= 5
          ? "text-yellow-600"
          : "text-green-500"
      }`}
    >
      {getStockTitle()}
    </h2>;
  </div>
*/

/* ===== Sticky Nav =====
  <nav aria-label="Breadcrumb" className="sticky top-[66px] z-40">
    <div className="container mx-auto px-4">
      <div className="flex items-center mb-2 space-x-2.5 text-sm font-semibold text-muted-foreground border border-border bg-background/80 backdrop-blur-md p-2 rounded-lg w-fit shadow-md">
        <Link
          to="/"
          aria-label="Home"
          className="hover:text-foreground"
        >
          <Home size={18} />
        </Link>

        <ChevronRight size={16} className="text-primary" />

        <Link to="/products" className="hover:text-foreground">
          Products
        </Link>

        <ChevronRight size={16} className="text-primary" />

        <Link
          to={`/products?category=${product.category_slug}`}
          className="hover:text-foreground capitalize"
        >
          {product.category_name}
        </Link>
      </div>
    </div>
  </nav>
*/

/* ===== Navbar =====
  <nav aria-label="Breadcrumb" >
    <div className="flex items-center justify-center mb-2.5 space-x-2.5 text-sm text-muted-foreground font-semibold border-2 border-border p-2 rounded-lg w-fit">
      <Link to="/" aria-label="Home" className="hover:text-foreground">
        <Home size={18} />
      </Link>

      <ChevronRight size={16} className="text-primary" />

      <Link
        to="/products"
        className="hover:text-foreground relative overflow-hidden group focus:outline-none"
      >
        <span className="block group-hover:-translate-y-full group-focus:-translate-y-full transition-transform duration-300">
          Products
        </span>

        <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] group-focus:translate-y-[-100%] transition-transform duration-300">
          Products
        </span>
      </Link>

      <a
        href="#"
        class="relative px-3 py-1 rounded-full transition-colors duration-300 hover:bg-indigo-600 hover:text-white"
      >
        Products
      </a>

      <a
        href="#"
        class="transition-transform duration-300 hover:scale-110 hover:text-indigo-500 hover:drop-shadow-md"
      >
        Products
      </a>

      <ChevronRight size={16} className="text-primary" />

      <Link
        // to={`/products?category=${encodeURIComponent(
        //   product.category_slug,
        // )}`}
        to={`/products?category=${product.category_slug}`}
        className="hover:text-foreground font-medium transition-colors relative overflow-hidden group focus:outline-none"
      >
        <span className="block group-hover:-translate-y-full group-focus:-translate-y-full transition-transform duration-300 capitalize">
          {product.category_name}
        </span>

        <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] group-focus:translate-y-[-100%] transition-transform duration-300">
          {product.category_name
            ?.split(" ")
            .map((w) =>
              w === "&" ? "&" : w[0].toUpperCase() + w.slice(1),
            )
            .join(" ")}
        </span>
      </Link>
    </div>
  </nav>
*/
