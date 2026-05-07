import { Star, ShoppingCart } from "lucide-react";

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { useDispatch } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";

const ProductCard = ({ product }) => {
  //console.log("Mapping Product", product);

  const dispatch = useDispatch();
  const location = useLocation();

  const [loadedImages, setLoadedImages] = useState({});
  const [errorImages, setErrorImages] = useState({});

  // ==================
  // Handle Add to Cart
  // ==================
  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    // console.log("Product Received", product);

    dispatch(addToCart({ product, quantity: 1 }));
  };

  return (
    <>
      <Link
        key={product.id}
        to={`/product/${product.id}`}
        // to={`/product/${product.id}${location.search}`}
        state={{ from: location }}
        className="glass-card hover:glow-on-hover animate-smooth group"
      >
        {/* Product Image, Badges, Add To Card button */}
        <div
          className={`relative w-full h-48 overflow-hidden rounded-lg mb-4 ${!loadedImages[product.id] ? "bg-primary/20 animate-pulse" : ""}`}
        >
          {/* Product Image */}
          {/* <img
            src={product.images?.[0]?.url || "productNoImage.png"}
            alt={product.name || "Product image unavailable"}
            className="w-full h-48 object-contain group-hover:scale-110 active:scale-90 transition-transform duration-300"
          /> */}

          {/* Main image */}
          {!errorImages[product.id] && product.images?.[0]?.url && (
            <img
              src={`${product.images?.[0]?.url}?f_auto&fm=webp&q=80&w=400&fit=contain`}
              loading="lazy"
              alt={product.name}
              className={`w-full h-full object-contain group-hover:scale-110 active:scale-90 transition-transform duration-300 ease-in-out ${
                loadedImages[product.id] ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() =>
                setLoadedImages((prev) => ({
                  ...prev,
                  [product.id]: true,
                }))
              }
              onError={() =>
                setErrorImages((prev) => ({
                  ...prev,
                  [product.id]: true,
                }))
              }
            />
          )}

          {/* Fallback image (ONLY if error or no URL) */}
          {(errorImages[product.id] || !product.images?.[0]?.url) && (
            <img
              src="/productNoImage.png"
              alt="Product image unavailable"
              className="w-full h-full object-contain group-hover:scale-110 active:scale-90 transition-all duration-300 ease-in-out opacity-100"
              loading="lazy"
              onLoad={() =>
                setLoadedImages((prev) => ({
                  ...prev,
                  [product.id]: true,
                }))
              }
            />
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col space-y-2">
            {/* New Product */}
            {new Date() - new Date(product.created_at) <
              30 * 24 * 60 * 60 * 1000 && (
              <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded">
                NEW
              </span>
            )}

            {/* Top Product */}
            {product.ratings >= 4 && (
              <span className="px-2 py-1 bg-gradient-to-r from-yellow-400 to-rose-500 text-white text-xs font-semibold rounded">
                TOP RATED
              </span>
            )}
          </div>

          {/* Quick Add to Cart */}
          <button
            onClick={(e) => handleAddToCart(product, e)}
            disabled={product.stock === 0}
            aria-label="Add to cart"
            title={product.stock === 0 ? "Out of stock" : "Add to cart"}
            className="absolute bottom-3 right-3 p-2 glass-card hover:glow-on-hover animate-smooth opacity-0 group-hover:opacity-100 hover:scale-105 active:scale-90 transition-opacity disabled:cursor-not-allowed"
          >
            <ShoppingCart
              className={`w-5 h-5 ${
                product.stock === 0 ? "text-gray-400" : "text-primary"
              }`}
            />
          </button>
        </div>

        {/* Product Name, Rating, Price, Availability */}
        <div>
          {/* Product Name */}
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* Product Rating */}
          <div className="flex items-center space-x-2 mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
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

            <span className="text-sm text-muted-foreground">
              ({product.review_count})
            </span>
          </div>

          {/* Product Price */}
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-xl font-bold text-primary">
              {Number(product.price).toLocaleString("en-BD", {
                style: "currency",
                currency: "BDT",
              })}
            </span>
          </div>

          {/* Product Availability */}
          <div>
            <span
              className={`text-xs font-semibold px-2 py-1 rounded ${
                product.stock > 5
                  ? "bg-green-500/20 text-gray-400"
                  : product.stock > 0
                    ? "bg-yellow-500/30 text-yellow-600"
                    : "bg-red-500/20 text-red-400"
              }`}
            >
              {product.stock > 5
                ? "In Stock"
                : product.stock > 0
                  ? "Limited Stock"
                  : "Out of Stock"}
            </span>
          </div>
        </div>
      </Link>
    </>
  );
};

export default ProductCard;
