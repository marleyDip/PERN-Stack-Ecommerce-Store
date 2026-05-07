import { useRef } from "react";
import { ChevronLeft, ChevronRight, Star, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";
import { useState } from "react";

const ProductSlider = ({ title, products }) => {
  //console.log("Title", title);
  //console.log("Products Are New or Top Rating", products);

  const [loadedImages, setLoadedImages] = useState({});
  const [errorImages, setErrorImages] = useState({});

  const dispatch = useDispatch();
  const scrollRef = useRef(null);

  // ===============
  // Scroll Function
  // ===============
  const scroll = (direction) => {
    const scrollAmount = 320;
    scrollRef.current?.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  // ===================
  // Add to Cart Handler
  // ===================
  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    // console.log("Product Received", product);

    dispatch(addToCart({ product, quantity: 1 }));
  };

  return (
    <>
      <section className="py-16">
        {/* Scrollbar */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-foreground">{title}</h2>

          <div className="flex space-x-2">
            <button
              onClick={() => scroll("left")}
              className="p-2 glass-card hover:glow-on-hover animate-smooth"
            >
              <ChevronLeft className="w-6 h-6 text-primary" />
            </button>

            <button
              onClick={() => scroll("right")}
              className="p-2 glass-card hover:glow-on-hover animate-smooth"
            >
              <ChevronRight className="w-6 h-6 text-primary" />
            </button>
          </div>
        </div>

        {/* New & Top Rated Product Limit 8 */}
        <div
          ref={scrollRef}
          className="flex pb-4 space-x-6 overflow-x-auto scrollbar-hide"
        >
          {products.map((product) => {
            return (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="flex-shrink-0 w-80 glass-card hover:glow-on-hover animate-smooth group"
              >
                {/* Product Image, Badges, Add to Cart Button */}
                <div
                  className={`relative w-full h-48 overflow-hidden rounded-lg mb-4 ${!loadedImages[product.id] ? "bg-primary/60 animate-pulse" : ""}`}
                >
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

                  {/* Product Badges */}
                  <div className="absolute top-3 left-3 flex flex-col items-start space-y-1.5">
                    {/* New Product */}
                    {Date.now() - new Date(product.created_at).getTime() <
                      30 * 24 * 60 * 60 * 1000 && (
                      <span className="px-2 py-1 text-xs font-semibold rounded text-white bg-gradient-to-tl from-blue-500 via-violet-500 to-pink-500 animate-border">
                        NEW
                      </span>
                    )}

                    {/* Top Product */}
                    {Number(product.ratings) >= 4 && (
                      <span className="px-2 py-1 bg-gradient-to-br from-yellow-400 via-amber-500 to-rose-600 text-white text-xs font-semibold rounded animate-border">
                        TOP RATED
                      </span>
                    )}
                  </div>

                  {/* Quick Add to Cart */}
                  <button
                    onClick={(e) => handleAddToCart(product, e)}
                    disabled={product.stock === 0}
                    aria-label="Add to cart"
                    title={product.stock === 0 ? undefined : "Add to cart"}
                    className="absolute bottom-3 right-3 p-2 glass-card hover:glow-on-hover animate-smooth opacity-0 group-hover:opacity-100 hover:scale-105 active:scale-90 transition-opacity disabled:cursor-not-allowed"
                  >
                    <ShoppingCart
                      className={`w-5 h-5 ${
                        product.stock === 0 ? "text-gray-400" : "text-primary"
                      }`}
                    />
                  </button>
                </div>

                {/* Product Details */}
                <div>
                  {/* Product Name */}
                  <h3 className="text-lg font-semibold line-clamp-2 text-foreground mb-2 group-hover:text-primary transition-colors">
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
                  <div className="flex items-center space-x-2 mb-1.5">
                    <span className="text-xl font-bold text-primary">
                      {Number(product.price).toLocaleString("en-BD", {
                        style: "currency",
                        currency: "BDT",
                      })}
                    </span>
                  </div>

                  {/* Product Availability & Stock Status */}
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
            );
          })}
        </div>
      </section>
    </>
  );
};

export default ProductSlider;

/* It lets you scroll a container left or right when you click a button
Common in product sliders / carousels

Full code (for reference)
 const scrollRef = useRef();

  const scroll = (direction) => {
    const scrollAmount = 320;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

Line-by-line explanation
1️. useRef() — create a handle
const scrollRef = useRef();


Think of this as: “I want a remote control for a DOM element.”

Later you will attach it to a div: <div ref={scrollRef}>
  => Now scrollRef.current = that div

2️. scroll(direction) — function to scroll
const scroll = (direction) => {
  This function receives: "left" or "right"
Decides which way to scroll

3️. Scroll distance
const scrollAmount = 320;
Means: Scroll 320 pixels per click

4️. scrollRef.current.scrollBy(...)
scrollRef.current.scrollBy({
  = scrollRef.current → the div
  = scrollBy() → move scroll position from current place

5️. Left or right logic (MOST IMPORTANT)
left: direction === "left" ? -scrollAmount : scrollAmount

This means:
Direction	Value	Result
  "left"	-320	Scroll left
  "right"	+320	Scroll right
    Negative = left
    Positive = right

6️. Smooth scrolling
behavior: "smooth",
Makes scrolling animated instead of instant

How this looks in JSX (IMPORTANT)
<button onClick={() => scroll("left")}>◀</button>

<div ref={scrollRef} className="scroll-container">
   products
</div>

<button onClick={() => scroll("right")}>▶</button>

Visual diagram
[ ◀ ]  |  Product  Product  Product  Product  |  [ ▶ ]
           ↑
      scrollRef.current

Click ▶ → moves right
Click ◀ → moves left

Why useRef here? (key reason)

useState → re-render (slow, unnecessary)
useRef → direct DOM control (perfect)

One sentence to remember

  => useRef lets you control a DOM element without re-rendering
*/

/* Explain scrollBy vs scrollTo

        scrollBy → move from current position
        scrollTo → move to an exact position

Think of a book
    scrollBy = “Turn 2 pages forward”
    scrollTo = “Go to page 10”

Visual diagram
Scroll positions (px):

0 ---- 200 ---- 400 ---- 600 ---- 800

Current position = 400

scrollBy
scrollBy({ left: 200 })

New position = 600

scrollTo
scrollTo({ left: 200 })

New position = 200

scrollBy (relative movement)
  element.scrollBy({
    left: 300,
    behavior: "smooth"
  });

✔ Moves relative to where you are now
✔ Best for buttons (next / previous)

Use cases: Carousels, Sliders, Left / right arrows

scrollTo (absolute movement)
  element.scrollTo({
    left: 0,
    behavior: "smooth"
  });

✔ Moves to an exact position
✔ Best for “go to start / end”

Use cases: Scroll to top, Jump to section, Reset slider position

Side-by-side                       comparison
Feature	                        scrollBy	scrollTo
Movement	                      Relative	Absolute
Depends on current scroll	      Yes	      No
Good for arrows	                yes	      no
Good for reset	                no	      yes

Your case (carousel) — correct choice
scrollBy({
  left: direction === "left" ? -320 : 320
})

Why?
  => Each click moves one step forward/back

Common mistake

Using scrollTo for arrows:

scrollTo({ left: 320 })
Every click goes to same place

One-line memory trick
    By = move by amount
    To = go to position
*/

/*  stopPropagation() — in very simple words

  It stops an event from going to parent elements

Think of it like this
You click a button

Click normally goes: Button → Card → Page

stopPropagation() says: “Stop here. Don’t go up.”

Simple diagram
Without stopPropagation:
Button → Card → Body → Document

With stopPropagation:
Button

Simple example (React)
  <div onClick={() => console.log("Card clicked")}>
    <button
      onClick={(e) => {
        e.stopPropagation();
        console.log("Button clicked");
      }}
    >
      Click
    </button>
  </div>

Click button: Button clicked

Click card (outside button): Card clicked

Why this is useful (real cases)
  Card with button inside
      Clicking card → open details
      Clicking button → add to cart
      Button click should NOT open card

Another real example
  <div onClick={openProduct}>
    <button
      onClick={(e) => {
        e.stopPropagation();
        addToCart();
      }}
    >
      Add to Cart
    </button>
  </div>

stopPropagation() vs preventDefault()
Method	          What it stops
stopPropagation	  Event bubbling
preventDefault	  Browser default action

Important notes
  = It does not stop the event itself
  = It only stops traveling upward
  = Child handler still runs

One-line memory trick
  => stopPropagation = don’t tell parent
*/

/* const handleAddToCart = (product, e) => {
  e.preventDefault();
  e.stopPropagation();

  dispatch(addToCart(product));
};

What this function does (one sentence)
  Adds a product to cart
  WITHOUT triggering parent click or page navigation

Line-by-line explanation
1️. Function parameters
(product, e)
product → item you want to add
e → click event

2️. e.preventDefault(
e.preventDefault();
  Stops the browser’s default behavior

Used when button is inside:
  <a>
  <form>
  clickable card with link

Example default behavior:
  = Page reload
  = Page navigation

3️. e.stopPropagation()
e.stopPropagation();
  Stops the click from going to parent elements

Prevents:
  = Card click
  = Redirect to product details

4️. Dispatch Redux action
dispatch(addToCart(product));
  Adds product to cart
  Updates Redux store
  UI updates

Real-world scenario (VERY IMPORTANT)
  <div onClick={openProductDetails}>
    <button onClick={(e) => handleAddToCart(product, e)}>
      Add to Cart
    </button>
  </div>

What happens WITHOUT protection
  Click button →
  Product added
  Product page opens (bad UX)

What happens WITH your code
  Click button →
  Product added
  Stay on same page

Visual flow diagram
  Button click
    |
    |-- preventDefault → no page reload
    |
    |-- stopPropagation → no parent click
    |
    |-- addToCart

When you need BOTH
Situation	                     preventDefault	   stopPropagation
Button inside link	           yes	              no
Button inside clickable card	 no	                yes
Button inside link + card	     yes	              yes

Your case → both needed

One-line summary

  = preventDefault stops browser action
  = stopPropagation stops parent click
*/

/* new Date() - new Date(product.createAt) <
30 * 24 * 60 * 60 * 1000

1️. new Date()
Gives current date & time (now)
  = 2025-12-20 19:45:00

2️. new Date(product.createAt)
Converts the product’s created date into a Date object
product.createAt = "2025-11-20T10:30:00Z"

3️. new Date() - new Date(product.createAt)

  => Current time − product creation time
  => Subtracting two dates in JavaScript gives difference in milliseconds
  => Result = How much time has passed since the product was created

4️. 30 * 24 * 60 * 60 * 1000
This converts 30 days into milliseconds
Unit	Calculation
1 day	24 hours
1 hour	60 minutes
1 minute	60 seconds
1 second	1000 ms

30 days = 30 × 24 × 60 × 60 × 1000

Final meaning (plain English)
“Is this product less than 30 days old?”

If YES → condition is true
If NO → condition is false

Practical example
Example 1: Product created 10 days ago
timeDiff = 10 days in ms
10 days < 30 days → true
✔ Product is new

Example 2: Product created 45 days ago
timeDiff = 45 days in ms
45 days < 30 days → false
  Product is old

Cleaner version (recommended)
  const DAYS_30 = 30 * 24 * 60 * 60 * 1000;
  const isNew = Date.now() - new Date(product.createAt).getTime() < DAYS_30;

Then you must compare dates, not milliseconds:
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      const isNew = new Date(product.createAt) > thirtyDaysAgo;

One-line summary
This checks whether a product was created within the last 30 days.
      Left side → product age
      Right side → 30 days
      < → comparison
      Result → true or false
*/

/* {Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      className={`w-4 h-4 ${
        i < Math.floor(product.ratings)
          ? "text-yellow-400 fill-current"
          : "text-gray-300"
      }`}
    />
  ))}

1️. Array(5)
Creates an empty array of length 5: [ , , , , ]

2️. [...Array(5)]
Spreads it into a real iterable array: [undefined, undefined, undefined, undefined, undefined]

3️. .map((_, i) => ...)
Loops 5 times
_ → value (unused)
i → index (0 to 4)

4️. Star logic
i < Math.floor(product.ratings)
If:
product.ratings = 3.7
Math.floor(3.7) = 3

Result:
i	 i < 3	  Star
0	 true	    yellow
1	 true	    yellow
2	 true	    yellow
3	 false	  gray
4	 false 	  gray

Visual output
For rating 3.7: ⭐⭐⭐☆☆
*/

/*   product.images?.[0]?.url

  product.images?.      // does images exist?
  [0]?                  // does index 0 exist?
  .url                  // get url

If any step fails, result becomes: undefined
No crash
Perfect for fallback images

Correct syntax:
  ?.property
  ?.[index]

Case 1: images does NOT exist
  product.images === undefined

Case 2: images exists but is empty
  product.images = []

Case 3: images exists and has data
  product.images = [{ url: "image.png" }]

If you do this: product.images[0].url

It will crash when:
  -- images is undefined
  -- OR images[0] is undefined

2️. What optional chaining really means
  -- ?. = “If this exists, continue — otherwise stop safely”


  product.images[0].url

Because backend data is async:
  -- First render → product exists
  -- Images may not be loaded yet
  -- React renders before API finishes.

One-line memory trick
  -- Use ?. every time data comes from API.
*/

/* Both optional chaining (?.) and logical AND (&&) prevent errors when data may be undefined —
but ?. is safer, cleaner, and modern.

1️. Logical AND (&&) — old way
Example
product.images && product.images[0] && product.images[0].url

How it works
  -- JavaScript checks left → right
  -- If anything is false / undefined, it stops

What it returns
  -- Either the value or false / undefined

Problems
  -- Hard to read
  -- Gets ugly with deep nesting
  -- Can return false instead of undefined

2️. Optional chaining (?.) — modern way
Example
product.images?.[0]?.url

How it works
  -- “If this exists, continue”
  -- If not, return undefined safely

What it returns
  -- Either the value or undefined

Benefits
  -- Clean
  -- Short
  -- Easy to read
  -- Made for API data

3️. Side-by-side comparison
Situation	&&	?.
Easy to read	❌	✅
Handles deep objects	❌	✅
Modern JS	❌	✅
Safer return value	❌	✅
Recommended for React	❌	✅


4️. Real React example (image)
  Logical AND
<img
  src={
    product.images &&
    product.images[0] &&
    product.images[0].url
  }
/>

Optional chaining (BEST)
<img
  src={product.images?.[0]?.url || "/placeholder.png"}
/>

5️. Edge case you SHOULD know
Logical AND can break UI
0 && "hello"   // returns 0

But:
0?.value       // returns undefined

So && can give unexpected results.

6️. When should you use &&?

✔ Conditional rendering: {isLoggedIn && <Profile />}

  Accessing API data → DON’T use &&

  Final rule (remember this)

Use ?. for data access
Use && for conditional rendering
*/

/* <div className="absolute top-3 left-3 flex flex-col space-y-2">
    {new Date() - new Date(product.created_at) <
      30 * 24 * 60 * 60 * 1000 && (
      <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded">
        NEW
      </span>
    )}

    {product.ratings >= 4 && (
      <span className="px-2 py-1 bg-gradient-to-r from-yellow-400 to-rose-500 text-white text-xs font-semibold rounded">
        TOP RATED
      </span>
    )}
  </div>

  <button
    onClick={(e) => handleAddToCart(product, e)}
    className="absolute bottom-3 right-3 p-2 glass-card hover:glow-on-hover animate-smooth opacity-0 group-hover:opacity-100 transition-opacity"
    disabled={product.stock === 0}
  >
    <ShoppingCart className="w-5 h-5 text-primary" />
  </button>

  {[...Array(5)].map((_, i) => {
    if (product.ratings >= i + 1) {
      return (
        <Star
          key={i}
          className="w-4 h-4 text-yellow-400 fill-current"
        />
      );
    }

    if (product.ratings >= i + 0.5) {
      return (
        <StarHalf
          key={i}
          className="w-4 h-4 text-yellow-400 fill-current"
        />
      );
    }

    return (
      <Star key={i} className="w-4 h-4 text-gray-300" />
    );
  })}
*/
