import { Sparkles, Star, Filter, X, Loader } from "lucide-react";
import Lottie from "lottie-react";
import loadingAnimation from "../assets/Loading.json";

import { useState, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useScroll } from "../contexts/ScrollContext";

import { useDispatch, useSelector } from "react-redux";
import { fetchAllProducts } from "../store/slices/productSlice";
import { toggleAIModal } from "../store/slices/popupSlice";

import ProductCard from "../components/Products/ProductCard";
import SearchInput from "../components/Products/SearchInput";
import AISearchModal from "../components/Products/AISearchModal";

import AppHelmet from "../components/AppHelmet";
import Pagination from "../components/common/Pagination";

import { AVAILABILITY_OPTIONS } from "../data/data";
import { buildSEO } from "../utils/seo";
import useTypingPlaceholder from "../hooks/useTypingPlaceholder";

const Products = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { scrollRef } = useScroll();

  const { products, totalProducts, categories } = useSelector(
    (state) => state.product,
  );

  // console.log("Total products per page", products);
  // console.log("All Category Name - ", categories);
  // console.log("Total products are", totalProducts);

  // ====================================
  // Custom hook to read query parameters
  // ====================================
  // const useQuery = () => {
  //   return new URLSearchParams(useLocation().search);
  // };

  // ==============================
  // Improved useQuery with useMemo
  // ==============================
  const useQuery = () => {
    const { search } = useLocation();
    return useMemo(() => new URLSearchParams(search), [search]);
  };

  //http://localhost:4000/products?category=electronics&search=laptop
  // From home page category section
  const query = useQuery();
  const searchTerm = query.get("search");
  const searchedCategory = query.get("category");

  const [searchQuery, setSearchQuery] = useState(searchTerm || "");
  const [selectedCategory, setSelectedCategory] = useState(
    searchedCategory || "",
  );

  /* const query = new URLSearchParams(location.search);

  const [searchQuery, setSearchQuery] = useState(query.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(
    query.get("category") || "",
  ); */

  const [currentPage, setCurrentPage] = useState(
    Number(query.get("page")) || 1,
  );
  const [priceRange, setPriceRange] = useState([0, 300000]);
  const [selectedRating, setSelectedRating] = useState(0);
  const [availability, setAvailability] = useState("");
  //const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setDebouncedSearch(searchQuery);
  //   }, 400); // delay (ms)

  //   return () => clearTimeout(timer);
  // }, [searchQuery]);

  // =======================
  // Handle Min Price Change
  // =======================
  const handleMinChange = (e) => {
    const newMin = parseInt(e.target.value);
    if (newMin <= priceRange[1]) {
      setPriceRange([newMin, priceRange[1]]);
      setCurrentPage(1);
    }
  };

  // =======================
  // Handle Max Price Change
  // =======================
  const handleMaxChange = (e) => {
    const newMax = parseInt(e.target.value);
    if (newMax >= priceRange[0]) {
      setPriceRange([priceRange[0], newMax]);
      setCurrentPage(1);
    }
  };

  // ===============================
  // Fetch Products on Filter Change
  // ===============================
  useEffect(() => {
    dispatch(
      fetchAllProducts({
        availability: availability,
        price: `${priceRange[0]}-${priceRange[1]}`,
        category: selectedCategory,
        ratings: selectedRating,
        // search: debouncedSearch,
        search: searchQuery,
        page: currentPage,
      }),
    );
  }, [
    dispatch,
    availability,
    priceRange,
    selectedCategory,
    selectedRating,
    searchQuery,
    currentPage,
  ]);

  // ================
  // Set value to URL
  // ================
  useEffect(() => {
    const updateURLParams = (params) => {
      const searchParams = new URLSearchParams(location.search);

      Object.entries(params).forEach(([key, value]) => {
        if (
          value === "" ||
          value === null ||
          value === undefined ||
          value === 0
        ) {
          searchParams.delete(key);
        } else {
          searchParams.set(key, value);
        }
      });

      navigate({
        pathname: location.pathname,
        search: `?${searchParams.toString()}`,
      });
    };

    updateURLParams({
      search: searchQuery,
      category: selectedCategory,
      price: `${priceRange[0]}-${priceRange[1]}`,
      ratings: selectedRating,
      availability,
      page: currentPage,
    });
  }, [
    searchQuery,
    selectedCategory,
    priceRange,
    selectedRating,
    availability,
    currentPage,
    location.search,
    location.pathname,
    navigate,
  ]);

  // 25 / 10 = 2.5 => 3
  const totalPages = Math.ceil(totalProducts / 8);

  // ===============================
  // Scroll to top smoothly whenever filters or search change
  // ==============================
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [
    scrollRef,
    priceRange,
    selectedCategory,
    selectedRating,
    availability,
    searchQuery,
    currentPage,
  ]);

  // ============================
  // Reset page when price change
  // ============================
  // useEffect(() => {
  //   setCurrentPage(1);
  // }, [priceRange, selectedCategory, selectedRating, availability, searchQuery]);

  // const isFirstRender = useRef(true);

  // useEffect(() => {
  //   if (isFirstRender.current) {
  //     isFirstRender.current = false;
  //     return;
  //   }

  //   setCurrentPage(1);
  // }, [priceRange, selectedCategory, selectedRating, availability, searchQuery]);

  // ===================================
  // Close mobile filter after selection
  // ===================================
  const closeMobileFilterIfNeeded = () => {
    if (window.innerWidth < 1024) {
      // lg breakpoint
      setIsMobileFilterOpen(false);
    }
  };

  // Placeholder texts to rotate
  const desktopTexts = useMemo(
    () => [
      "Search products by name, or description",
      "Find products by name or key features",
      "Search electronics, fashion, and more",
    ],
    [],
  );

  // Shorter cycle for mobile
  const mobileTexts = useMemo(
    () => ["Search products by name", "Find products by description"],
    [],
  );

  const placeholder = useTypingPlaceholder({
    desktopTexts,
    mobileTexts,
    disable: !!searchQuery,
  });

  // =======
  // Loading
  // =======
  // if (loading) {
  //   return (
  //     <div className="flex items-center justify-center space-x-2 h-screen">
  //       <Loader className="size-10 animate-spin" />
  //       <p className="text-muted-foreground text-base sm:text-lg font-bold text-center">
  //         Products | Deep Store…
  //       </p>
  //     </div>
  //   );
  // }

  // ===
  // SEO
  // ===
  const seo = buildSEO({
    type: "products",
    category: selectedCategory,
    search: searchQuery,
    page: currentPage,
  });

  // !!value = converts to true/false instead of Boolean(searchQuery)
  // shorter and commonly used in React codebases
  const isFilteredPage = !!searchQuery || currentPage > 1;

  return (
    <>
      {/* ===== SEO ===== */}
      <AppHelmet
        key={location.pathname + location.search}
        {...seo}
        noIndex={isFilteredPage}
      />

      {/* ===== Page Content ===== */}
      <div className="min-h-screen py-20">
        <div className="container mx-auto px-4 pb-8 md:pb-16">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* ===== Mobile Filter Toggle ===== */}
            <button
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="lg:hidden flex items-center mb-4 p-3 space-x-2 glass-card hover:glow-on-hover animate-smooth"
            >
              <Filter className="w-5 h-5" />
              <span>Filter</span>
            </button>

            {/* ===== Sidebar Filter ===== */}
            <div
              className={`lg:block ${
                isMobileFilterOpen ? "block" : "hidden"
              } w-full lg:w-80 space-y-6`}
            >
              <div className="glass-panel">
                <h2 className="text-xl font-medium text-foreground mb-3">
                  Filters
                </h2>

                {/* ===== Price Range ===== */}
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-foreground mb-3">
                    Price Range
                  </h3>

                  <div className="flex flex-col space-y-2">
                    {/* <input
                      type="range"
                      min="0"
                      max="1000000"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], e.target.value])
                      }
                      className="w-full"
                    /> */}

                    {/* max slide */}
                    <input
                      type="range"
                      min="0"
                      max="300000"
                      value={priceRange[1]}
                      onChange={handleMaxChange}
                      onMouseUp={closeMobileFilterIfNeeded}
                      onTouchEnd={closeMobileFilterIfNeeded}
                      className="w-full cursor-pointer"
                    />

                    {/* min slider */}
                    <input
                      type="range"
                      min="0"
                      max="300000"
                      value={priceRange[0]}
                      onChange={handleMinChange}
                      onMouseUp={closeMobileFilterIfNeeded}
                      onTouchEnd={closeMobileFilterIfNeeded}
                      className="w-full cursor-pointer"
                    />

                    {/* Price Labels */}
                    <div className="flex justify-between text-sm font-bold text-muted-foreground">
                      <span>BDT {priceRange[0].toLocaleString("en-BD")}</span>

                      <span>BDT {priceRange[1].toLocaleString("en-BD")}</span>
                    </div>
                  </div>
                </div>

                {/* ===== Rating ===== */}
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-foreground mb-3">
                    Rating
                  </h3>

                  <div className="space-y-2">
                    {[4, 3, 2, 1].map((rating) => {
                      return (
                        <button
                          key={rating}
                          onClick={() => {
                            setSelectedRating(
                              selectedRating === rating ? 0 : rating,
                            );
                            setCurrentPage(1);
                            closeMobileFilterIfNeeded();
                          }}
                          className={`flex items-center space-x-2 w-full p-2 rounded ${
                            selectedRating === rating
                              ? "bg-primary/20 font-semibold"
                              : "hover:bg-secondary"
                          }`}
                        >
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < rating
                                  ? "text-yellow-400 fill-current"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* ===== Availability ===== */}
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-foreground mb-3">
                    Availability
                  </h3>

                  <div className="space-y-2">
                    {AVAILABILITY_OPTIONS.map(({ value, label }) => (
                      <button
                        key={value}
                        onClick={() => {
                          setAvailability(availability === value ? "" : value);
                          setCurrentPage(1);
                          closeMobileFilterIfNeeded();
                        }}
                        className={`w-full p-3 text-left rounded transition ${
                          availability === value
                            ? "bg-primary/20 font-semibold"
                            : "hover:bg-secondary"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* <div className="space-y-2">
                    {["in-stock", "limited", "out-of-stock"].map((status) => {
                      return (
                        <button
                          key={status}
                          onClick={() =>
                            setAvailability(
                              availability === status ? "" : status
                            )
                          }
                          className={`w-full p-3 text-left rounded ${
                            availability === status
                              ? "bg-primary/20"
                              : "hover:bg-secondary"
                          }`}
                        >
                          {status === "in-stock"
                            ? "In Stock"
                            : status === "limited"
                            ? "Limited Stock"
                            : "out of Stock"}
                        </button>
                      );
                    })}
                  </div> */}
                </div>

                {/* ===== Category ===== */}
                <div className="mb-6">
                  <h2 className="text-lg font-medium text-foreground mb-3">
                    Category
                  </h2>

                  <div className="space-y-2">
                    {/* All Categories */}
                    <button
                      onClick={() => {
                        setSelectedCategory("");
                        setCurrentPage(1);
                        closeMobileFilterIfNeeded();
                      }}
                      className={`w-full p-2 text-left rounded ${
                        !selectedCategory
                          ? "bg-primary/20 font-semibold"
                          : "hover:bg-secondary"
                      }`}
                    >
                      All Categories
                    </button>

                    {/* Individual Categories */}
                    {categories.map((category) => {
                      return (
                        <button
                          key={category.id}
                          onClick={() => {
                            setSelectedCategory(category.slug);
                            //setSelectedCategory(category.id);
                            setCurrentPage(1);
                            closeMobileFilterIfNeeded();
                          }}
                          className={`w-full p-2 text-left rounded capitalize ${
                            selectedCategory === category.slug
                              ? "bg-primary/20 font-semibold"
                              : "hover:bg-secondary"
                          }`}
                        >
                          {category.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* ===== Main Content ===== */}
            <div className="flex-1">
              {/* ===== Search Bar & AI ===== */}
              <div className="mb-8 flex max-[440px]:flex-col items-center gap-2">
                {/* Search Bar */}
                <SearchInput
                  value={searchQuery}
                  placeholder={placeholder}
                  onChange={setSearchQuery}
                  onSearchChange={() => setCurrentPage(1)}
                />

                {/* AI Search Bar */}
                <button
                  onClick={() => dispatch(toggleAIModal())}
                  className="group relative inline-flex flex-center justify-center p-0.5 overflow-hidden text-sm font-medium text-gray-900 dark:text-white hover:text-white rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 group-hover:from-purple-500 group-hover:to-pink-500 focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 max-[440px]:min-w-full min-w-[132px]"
                >
                  <span className="relative w-full flex items-center justify-center px-5 py-3 gap-2 bg-white dark:bg-gray-900 group-hover:bg-transparent group-hover:dark:bg-transparent rounded-md transition-all ease-in duration-75">
                    <Sparkles className="w-5 h-5" />
                    <span>AI Search</span>
                  </span>
                </button>
              </div>

              {/* ===== Products Grid ===== */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {products.length > 0 ? (
                  products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))
                ) : (
                  /* Products Not Found */
                  <div className="flex flex-col items-center justify-center py-0 sm:py-8 col-span-full">
                    <Lottie
                      animationData={loadingAnimation}
                      loop={true}
                      className="w-64 h-64 sm:w-80 sm:h-80"
                    />

                    <p className="text-muted-foreground text-base sm:text-lg font-bold mt-0 text-center">
                      No products found matching your criteria.
                    </p>
                  </div>
                )}
              </div>

              {/* ===== Pagination ===== */}
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              )}
            </div>
          </div>
        </div>

        {/* ===== AI search Modal ===== */}
        <AISearchModal />
      </div>
    </>
  );
};

export default Products;

/* The useLocation() hook is a core feature of React Router DOM that provides access to the current location object, which represents the current URL in the browser.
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

/* const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};
It reads query parameters from the browser URL
Example URL:

  /products?category=shoes&price=0-500&ratings=4

  This hook helps you easily get: category = shoes, price = 0-500, ratings = 4

inside a React component.

Piece-by-piece Explanation
1️. useLocation()

useLocation() Comes from react-router-dom
Gives info about the current URL
Example output:

  {
    pathname: "/products",
    search: "?category=shoes&price=0-500&ratings=4",
    hash: "",
    state: null
  }

2️.search
useLocation().search
Extracts only the query string

Result: "?category=shoes&price=0-500&ratings=4"

3️. new URLSearchParams(...)
      = new URLSearchParams("?category=shoes&price=0-500&ratings=4")
Built-in JavaScript API
Converts query string into an easy-to-use object

You can now do:
query.get("category") // "shoes"
query.get("price")    // "0-500"
query.get("ratings")  // "4"

Final Flow (Visual)
                      Browser URL
                        ↓
                      useLocation()
                        ↓
                      .search
                        ↓
                      URLSearchParams
                        ↓
                      query.get("key")

✔ How to Use useQuery in a Component
  import { useLocation } from "react-router-dom";

  const useQuery = () => new URLSearchParams(useLocation().search);

  function Products() {
    const query = useQuery();

    const category = query.get("category");
    const price = query.get("price");
    const ratings = query.get("ratings");

    console.log(category, price, ratings);
    return <div>Products Page</div>;
  }

Why this pattern is useful
  ✔ Clean and reusable
  ✔ No repeated parsing code
  ✔ Keeps UI synced with URL filters
  ✔ Perfect for pagination, filters, search

This is industry-standard in React apps.

Small Improvement (optional but recommended)
To avoid re-creating it every render:

  const useQuery = () => {
    const { search } = useLocation();
    return useMemo(() => new URLSearchParams(search), [search]);
  };

(Only needed for performance-heavy pages.)

One-line Summary
    => useQuery is a custom hook that converts the URL query string into an object so you can easily read filters like category, price, and ratings inside React components.
*/

/* const useQuery = () => {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
};
This is a custom React hook.

What problem does this solve?
It helps you read query parameters from the URL easily.

Example URL: /products?category=shoes&price=0-500&ratings=4&page=2

1️. useLocation()
const { search } = useLocation();
useLocation() comes from react-router-dom.
It gives info about the current URL:
  {
    pathname: "/products",
    search: "?category=shoes&price=0-500&ratings=4&page=2",
    hash: "",
    state: null
  }
You are only extracting search: search = "?category=shoes&price=0-500&ratings=4&page=2"

2️. URLSearchParams
    new URLSearchParams(search)
This converts the query string into a helper object.

Example: const query = new URLSearchParams("?category=shoes&ratings=4");

Now you can do:
query.get("category"); // "shoes"
query.get("ratings");  // "4"
query.get("page");     // null

3️. Why useMemo?
useMemo(() => new URLSearchParams(search), [search])

This means: “Only recreate URLSearchParams when the URL changes.”

  ✔ Performance optimization
  ✔ Prevents unnecessary recalculations
  ✔ Avoids new object creation on every render

Without useMemo, this would run every render, even if the URL didn’t change.

4️. Final return value
return URLSearchParams instance
So when you call:
const query = useQuery();

One-line summary
  => useQuery is a custom hook that converts the URL query string into an easy-to-use object and updates automatically when the URL changes.

useMemo(() => new URLSearchParams(search), [search]);

You’re confused about: []

“URL changes”

When does this run?

First: What does [search] mean?
[search] is a dependency array.

It means: “Only run this function again when search changes.”

Think like this (VERY IMPORTANT)
Without dependency array

useMemo(() => {...});
  => Runs every render (bad / wasteful)

With dependency array

useMemo(() => {...}, [search]);
  => Runs only when search value changes

What is search?
From React Router:

const { search } = useLocation();
search is the query string part of the URL:

URL	search
  /products	""
  /products?category=shoes	"?category=shoes"
  /products?category=shoes&page=2	"?category=shoes&page=2"

So changing filters, pagination, rating, etc. = URL changes = search changes

Example (step-by-step)
Initial load
URL: /products
search = ""
useMemo runs once.

User selects category "Laptop"
URL changes to: /products?category=laptop

Now:
search = "?category=laptop"
  ➡ search changed
  ➡ useMemo runs again
  ➡ New URLSearchParams created

User selects rating 4 ⭐
URL: /products?category=laptop&ratings=4

Now:
search = "?category=laptop&ratings=4"
  ➡ search changed again
  ➡ useMemo runs again

User clicks pagination page 2
URL: /products?category=laptop&ratings=4&page=2
  ➡ Same logic

Why NOT [] empty array?
If you wrote: useMemo(() => new URLSearchParams(search), []);

This means: “Run this ONLY ONCE when component mounts.”

Problem:
  URL can change
  But URLSearchParams will NOT update
  Filters & pagination break

Why [search] is PERFECT
  React Router updates search
  useMemo listens to search
  Query params stay in sync
  No unnecessary re-renders

Super simple mental model
            URL changes
              ↓
            search changes
              ↓
            dependency array notices change
              ↓
            useMemo runs again
              ↓
            query params update

Tiny analogy (real life)
Imagine:
search = TV remote battery
useMemo = TV
[search] = "Only turn on TV when battery changes"

No battery change → no TV update
Battery change → TV updates immediately

One-line summary (memorize this)
  => [search] tells React: “Recalculate query params only when the URL query string changes.”

  useMemo only caches a value
  = It does NOT trigger re-render

    WITHOUT useMemo
    render
      ↓
    new URLSearchParams()
      ↓
    new object every time

    WITH useMemo
    render
      ↓
    search changed?
      ├─ yes → recalculate value
      └─ no → reuse cached value

Final simple sentence (remember this)
    => Re-render happens because state/URL changes.
    => useMemo only optimizes what happens during re-render.
*/

/* ["in-stock", "limited", "out-of-stock"]
This is just an array of availability types.

2️. .map() creates buttons
.map((status) => {
  = For each status, React creates one button.
  = So you get 3 buttons automatically instead of writing them manually.

3️. key={status}
  key={status}
  React needs a unique key
  Here the status string is unique → good choice

4️. Click behavior (toggle logic)
  onClick={() =>
    setAvailability(
      availability === status ? "" : status
    )
  }

This means:
  Current state	     Clicked	           Result
  ""	               in-stock	          "in-stock"
  in-stock	         in-stock	          "" (removed)
  limited	           out-of-stock	      "out-of-stock"

  Click once = apply filter
  Click again = remove filter
*/

/* flex max-[440px]:flex-col items-center

flex
  Makes the element a flex container
  Children are placed in a row by default
  Default direction: row

max-[440px]:flex-col
  Responsive Tailwind class
  When screen width is 440px or smaller:
  Change layout to column
    Bigger screens (>440px): flex-row
    Small screens (≤440px): flex-col

items-center
  Aligns items on the cross-axis

  = In flex-row → vertical center
  = In flex-col → horizontal center

Combined meaning (plain English)
“Show items in a row, centered.
  => But on very small screens (440px or less), stack them vertically and keep them centered.”

Visual Example
Desktop / Tablet (>440px)
  [ Item 1 ]  [ Item 2 ]  [ Item 3 ]

Mobile (≤440px)
  [ Item 1 ]
  [ Item 2 ]
  [ Item 3 ]

Common use cases
  Product price + button
  Image + text
  Cart item layout
  Profile avatar + name
*/

/* This “Too many re-renders” error is happening because a state update is being triggered during render, not during an event.

Let’s pinpoint and fix it cleanly.

Why you’re getting “Too many re-renders”

This usually happens when you call a function instead of passing it to an event handler.

Common mistake (very likely in your code)
  onMouseUp={closeMobileFilterIfNeeded()}
  onTouchEnd={closeMobileFilterIfNeeded()}

  ⬆ This executes immediately on render, which updates state → render again → infinite loop.

Correct Fix (MOST IMPORTANT)

Pass the function reference
  onMouseUp={closeMobileFilterIfNeeded}
  onTouchEnd={closeMobileFilterIfNeeded}

React will now call it only when the event happens
Safe closeMobileFilterIfNeeded function

Make sure it looks like this:
  const closeMobileFilterIfNeeded = () => {
    if (window.innerWidth < 1024) {
      setIsMobileFilterOpen(false);
    }
  };

  ✔ No render-time updates
  ✔ No infinite loop
  ✔ Mobile-only behavior preserved

Full correct slider example (copy–paste safe)

<input
  onMouseUp={closeMobileFilterIfNeeded}
  onTouchEnd={closeMobileFilterIfNeeded}
/>

  Rule to remember (React golden rule)

  onClick={myFunc()} → causes re-render loop
  onClick={myFunc} → correct

Final Result
  ✔ No more “too many re-renders”
  ✔ Price slider works smoothly
  ✔ Mobile filter closes after interaction, not during
  ✔ Production-ready UX
*/

/* Main Content
  <div className="flex-1">

    == Search Bar & AI
    <div className="mb-8 flex max-[440px]:flex-col items-center gap-2">
      == Search Bar
      <div className="relative w-[-webkit-fill-available] group">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 group-hover:scale-110 active:scale-95 w-5 h-5 text-muted-foreground" />
        <input />
      </div>

      == AI Search Bar
      <button
        onClick={() => dispatch(toggleAIModal())}
      >
        <span>
          <Sparkles className="w-5 h-5" />
          <span>AI Search</span>
        </span>
      </button>
    </div>

    == Products Grid
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>

    == Products Grid
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
      {products.length > 0 ? (
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      ) : (
        == Products Not Found
        <div className="flex flex-col items-center justify-center py-0 sm:py-8 col-span-full">
        </div>
      )}
    </div>

    == Pagination
    {totalPages > 1 && (
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    )}

    == No Results
    {products.length === 0 && (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">
          No products found matching your criteria.
        </p>
      </div>
    )}
  </div>
*/
