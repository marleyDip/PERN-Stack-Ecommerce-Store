import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const CategoryGrid = () => {
  const { categories } = useSelector((state) => state.product);

  // Track which images are loaded
  const [loadedImages, setLoadedImages] = useState({});

  const handleImageLoad = (id) => {
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-foreground mb-4">
          Shop by Category
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Discover our wide range of products across different categories
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((category) => {
          // const imageUrl = category.image?.url || "/images/default-category.png"; // fallback image

          const imageUrl = category.image?.url;

          const isLoaded = loadedImages[category.id];

          return (
            <Link
              key={category.id}
              to={`/products?category=${category.slug}`}
              className="group glass-card p-6 text-center hover:glow-on-hover animate-smooth"
            >
              {/* Skeleton placeholder */}
              {/* <div className="relative overflow-hidden rounded-lg mb-4 w-full h-32 bg-gray-200 animate-pulse"> */}

              {/* Only apply pulse while image is loading */}
              <div
                className={`relative overflow-hidden rounded-lg mb-4 w-full h-32 group-hover:shadow-lg transition-shadow duration-500 ease-in-out ${
                  !isLoaded ? "bg-primary animate-pulse" : ""
                }`}
                // className={`relative overflow-hidden rounded-lg mb-4 w-full h-32 ${
                //   !isLoaded ? "bg-gray-200 animate-pulse" : ""
                // }`}
              >
                <img
                  src={`${imageUrl}?w=300&h=200&c=fill&q_auto&f_auto`}
                  alt={category.name}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-all duration-500 ease-in-out ${
                    isLoaded ? "opacity-100" : "opacity-0"
                  } group-hover:scale-110 active:scale-95`}
                  onLoad={() => handleImageLoad(category.id)}
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors capitalize">
                {category.name}
              </h3>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default CategoryGrid;

// import { Link } from "react-router-dom";
// //import { axiosInstance } from "../../lib/axios";
// //import { useEffect, useState } from "react";

// import { useSelector } from "react-redux";

// //import { categories } from "../../data/products";

// const CategoryGrid = () => {
//   // const [categories, setCategories] = useState([]);

//   // const fetchCategories = async () => {
//   //   try {
//   //     const res = await axiosInstance.get("/category/getAllCategory");
//   //     //console.log("Fetching Category", res);

//   //     setCategories(res.data.categories || []);
//   //   } catch (error) {
//   //     console.error("Error fetching blogs:", error);
//   //   }
//   // };

//   const { categories } = useSelector((state) => state.product);
//   // console.log("Fetching Category", categories);

//   return (
//     <section className="py-16">
//       <div className="text-center mb-12">
//         <h2 className="text-4xl font-bold text-foreground mb-4">
//           Shop by Category
//         </h2>
//         <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
//           Discover our wide range of products across different categories
//         </p>
//       </div>

//       {/* grid = 2D, create row and column automatically = grid grid-flow-row
//           = grid grid-flow-row(default)         = grid grid-flow-col
//             a                                     a b c d e
//             b
//             c
//             d
//             e

//       spouse, a, b, c, d, e....grid grid-cols-2, (row = 3, define col = 2...default row left - right)
//             a b
//             c d
//             e

//       grid grid-rows-2 grid-flow-col, (col = 3, define row = 2....column top - bottom)
//             a c e
//             b d

//       items go left→right	= grid grid-cols-X + by default grid-flow-row
//       items go top→bottom	= grid grid-rows-X + grid-flow-col */}

//       {/* <div className="grid grid-rows-2 grid-flow-col gap-6"> */}
//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {categories.map((category) => (
//           <Link
//             key={category.id}
//             to={`/products?category=${category.slug}`}
//             // to={`/products?category=${encodeURIComponent(category.name)}`}
//             // to={`/products?category=${category.id}`}
//             className="group glass-card p-6 text-center hover:glow-on-hover animate-smooth"
//           >
//             <div className="relative overflow-hidden rounded-lg mb-4">
//               <img
//                 // src={`${category.image?.url || "/images/default-category.png"}?w=300`}
//                 src={`${category.image?.url}?w=300`}
//                 alt={category.slug}
//                 loading="lazy"
//                 className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
//             </div>

//             <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors capitalize">
//               {category.name}
//             </h3>
//           </Link>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default CategoryGrid;

/*  grid-flow-col is short for grid-auto-flow: column;

👉 It changes the direction that grid items flow automatically

Normally grid places items like this (row direction):
        A B C
        D E F


But grid-flow-col makes it fill columns first 👇
          A D
          B E
          C F

Simple explanation
      Without grid-flow-col (default: grid-flow-row)
      Fill row → then next row
              1 2 3
              4 5 6

      With grid-flow-col
      Fill column → then next column
              1 4
              2 5
              3 6

Why people use it?
Example: you want columns instead of rows automatically.

          <div class="grid grid-flow-col gap-4">
            <div>1</div>
            <div>2</div>
            <div>3</div>
          </div>

  = This creates a horizontal row (because items are filling columns)

In Tailwind:
class	               means
grid-flow-row	       items go left-to-right (default)
grid-flow-col	       items go top-to-bottom per column

When you need it?
Example: image slider, horizontal cards, navbar items in grid, etc.

🟦 How Grid normally flows
Default (grid-flow-row)
Fills row by row
    A B C
    D E F

🟩 With grid-flow-col
Fills column by column
    A D
    B E
    C F

🔥 Visual + Tailwind examples
Default (row)
      <div class="grid grid-cols-3 gap-3">
        A B C D E F
      </div>

      Result:
      A B C
      D E F

grid-flow-col (column)
      <div class="grid grid-rows-3 grid-flow-col gap-3">
        A B C D E F
      </div>

      Result:
      A D
      B E
      C F

💡 Why this happens?
Without grid-flow-col
        grid places items like reading a book → left to right

With grid-flow-col
        grid places items top to bottom, then goes to next column

Concept	          What it does
grid-flow-col	    items fill columns first
grid-flow-row 	  default (row first)
*/

/* Great question — you CAN use grid-rows-…, but you must understand one key thing about Grid:

👉 Rows control HEIGHT
👉 Columns control how many items sit next to each other

So your items don’t “move into rows” just because you wrote grid-rows-3.

Think of this like a bookshelf:
    columns = how many books per line
    rows = how many lines (height spaces) the shelf has
If you don’t tell how many columns, you only get one “book per line”.

❓ So why your grid-rows-3 doesn’t look like 3 rows?

Because CSS default flow is:
             grid-auto-flow: row;
This means:
         items fill columns first
NOT rows
(because columns are undefined, it assumes 1 column)

The grid looks like:
column 1
            A
            B
            C
            D
            E

🧠 If you want items to fill rows first

You must add this:
       grid-auto-flow: column;
<div class="grid grid-rows-3 grid-auto-flow-column gap-6">

      This will fill like:
      A D
      B E
      C


BUT note: Tailwind doesn’t have grid-auto-flow-column by default.
Instead, you write:

     <div class="grid grid-rows-3 grid-flow-col gap-6">
Tailwind class = grid-flow-col

✔ Correct Tailwind example
<div className="grid grid-rows-3 grid-flow-col gap-6">

Now your items will fill like:
row 1 → row 2 → row 3 → next column

WITHOUT grid-flow-col
          A
          B
          C
          D
          E

WITH grid-flow-col
          A D
          B E
          C .

  => You MUST add: grid-flow-col
  => otherwise Grid thinks you want row-based placement.

Quick rule
you want	                use
items go left→right	    grid grid-cols-X + by default grid-flow-row
items go top→bottom	    grid grid-rows-X + grid-flow-col

Your fixed component
          <div className="grid grid-rows-3 grid-flow-col gap-6">
            ...
          </div>
*/

/* ===== Capitalize Name js logic =====

  ===== here logic for if says - sports car => Sports Car or home & garden => Home & Garden =====
  const formatCategoryName = (name = "") =>
    name
      .toLowerCase()
      .split(" ")
      .map((word) =>
        word === "&" ? "&" : word.charAt(0).toUpperCase() + word.slice(1),
      )
      .join(" ");

  ========================================
  ===== here logic for if says - sports car => Sports car =====
  const formatCategoryName = (name = "") => {
    const text = name.toLowerCase();

    // If contains "&" → Title Case all words
    if (text.includes("&")) {
      return text
        .split(" ")
        .map((word) =>
          word === "&" ? "&" : word.charAt(0).toUpperCase() + word.slice(1),
        )
        .join(" ");
    }

    // Otherwise → capitalize ONLY first word
    const words = text.split(" ");
    return words
      .map((word, index) =>
        index === 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word,
      )
      .join(" ");
  };

  {formatCategoryName(category.name)}

  {category.name.charAt(0).toUpperCase() + category.name.slice(1)}

  {category?.name?.split(" ").map((w) => (w === "&" ? "&" : w[0].toUpperCase() + w.slice(1))).join(" ")}
*/

/* Explanation:

  w=300 → width 300px

  h=200 → height 200px

  c=fill → crop to fit

  q_auto → automatic quality

  f_auto → automatic format (webp if supported)

✅ Smaller images = faster load
✅ Cloudinary automatically delivers modern formats

*/
