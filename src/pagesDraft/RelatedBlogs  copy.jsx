// import {
//   ArrowRight,
//   CalendarClock,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import { useRef } from "react";
// import { useState } from "react";
// import { Link } from "react-router-dom";

// const RelatedBlogs = ({ currentId, blogs }) => {
//   const [loadedImages, setLoadedImages] = useState({});
//   const [errorImages, setErrorImages] = useState({});

//   // Find the blog that matches the slug, is not show
//   const related = blogs.filter((b) => b.id !== currentId);
//   //console.log("The related product", related);

//   const scrollRef = useRef(null);

//   // ===============
//   // Scroll Function
//   // ===============
//   const scroll = (direction) => {
//     const el = scrollRef.current;
//     if (!el) return;

//     const scrollAmount = el.clientWidth * 0.8;
//     const maxScroll = el.scrollWidth - el.clientWidth;

//     // If already at edges, do nothing
//     if (direction === "left" && el.scrollLeft <= 0) return;
//     if (direction === "right" && el.scrollLeft >= maxScroll) return;

//     let nextScroll =
//       direction === "left"
//         ? el.scrollLeft - scrollAmount
//         : el.scrollLeft + scrollAmount;

//     // Clamp to min/max
//     nextScroll = Math.max(0, Math.min(nextScroll, maxScroll));

//     el.scrollTo({
//       left: nextScroll,
//       behavior: "smooth",
//     });
//   };

//   return (
//     <section className="mt-12">
//       <div className="container mx-auto px-4">
//         {/* Scrollbar */}
//         <div className="flex items-center justify-between mb-8">
//           <h2 className="text-3xl font-bold">
//             Related <span className="text-primary">Articles</span>
//           </h2>

//           <div className="flex space-x-2">
//             <button
//               disabled={scrollRef.current?.scrollLeft <= 0}
//               onClick={() => scroll("left")}
//               className="p-2 glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <ChevronLeft className="w-6 h-6 text-primary" />
//             </button>

//             <button
//               disabled={
//                 scrollRef.current?.scrollLeft >=
//                 scrollRef.current?.scrollWidth - scrollRef.current?.clientWidth
//               }
//               onClick={() => scroll("right")}
//               className="p-2 glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <ChevronRight className="w-6 h-6 text-primary" />
//             </button>
//           </div>
//         </div>

//         {/* <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide"> */}
//         {/* <div className="flex flex-col sm:flex-row gap-6 pb-4"> */}
//         <div
//           ref={scrollRef}
//           className="flex pb-4 space-x-6 overflow-x-auto scrollbar-hide"
//         >
//           {related?.map((blog, index) => (
//             <div
//               key={index}
//               /* className="w-full sm:w-[310px] rounded-xl border border-border bg-background hover:shadow-lg hover:-translate-y-1 transition duration-300" */
//               className="w-80 flex-shrink-0 rounded-xl border border-border bg-background hover:shadow-lg hover:-translate-y-1 transition duration-300"
//             >
//               {/* Blog Feature Image */}
//               <div
//                 className={`w-full h-44 rounded-t-xl overflow-hidden ${!loadedImages[blog.id] ? "bg-primary/20 animate-pulse" : ""}`}
//               >
//                 {/* Main Image */}
//                 {!errorImages[blog.id] && blog.featured_image?.url && (
//                   <img
//                     src={`${blog.featured_image.url}?f_auto&fm=webp&q=60&w=400&fit=crop`}
//                     loading="lazy"
//                     alt={blog.title}
//                     className={`w-full h-full object-cover transition-all duration-500 ease-in-out ${
//                       loadedImages[blog.id] ? "opacity-100" : "opacity-0"
//                     }`}
//                     onLoad={() =>
//                       setLoadedImages((prev) => ({
//                         ...prev,
//                         [blog.id]: true,
//                       }))
//                     }
//                     onError={() =>
//                       setErrorImages((prev) => ({
//                         ...prev,
//                         [blog.id]: true,
//                       }))
//                     }
//                   />
//                 )}

//                 {/* Fallback image (ONLY if error or no URL) */}
//                 {(errorImages[blog.id] || !blog.featured_image?.url) && (
//                   <img
//                     src="/productNoImage.png"
//                     alt="No image available"
//                     className="w-full h-full object-cover transition-all duration-500 ease-in-out opacity-100"
//                     loading="lazy"
//                     onLoad={() =>
//                       setLoadedImages((prev) => ({
//                         ...prev,
//                         [blog.id]: true,
//                       }))
//                     }
//                   />
//                 )}
//               </div>

//               <div className="p-5">
//                 <div className="flex flex-wrap items-center gap-2 text-muted-foreground font-medium mb-2">
//                   {/* Published Date */}
//                   <p className="text-xs flex items-center gap-1">
//                     <CalendarClock className="w-3.5 h-3.5" />
//                     {new Date(
//                       blog?.created_at === blog?.updated_at
//                         ? blog.created_at
//                         : blog.updated_at,
//                     ).toLocaleString("en-US", {
//                       weekday: "short", // Mon
//                       month: "long", // June
//                       day: "numeric", // 14
//                       year: "numeric", // 2026
//                       hour: "numeric", // 10
//                       minute: "2-digit", // 30
//                       hour12: false, // 24h format
//                     })}
//                   </p>

//                   {/* Edited Indicator */}
//                   {blog.created_at !== blog.updated_at && (
//                     <>
//                       <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60" />
//                       <span className="text-xs flex items-center">Edited</span>
//                     </>
//                   )}
//                 </div>

//                 <h3 className="text-primary font-semibold mb-2 line-clamp-2">
//                   {blog.title}
//                 </h3>

//                 <p className="text-sm font-medium text-muted-foreground line-clamp-2 mb-4">
//                   {blog.excerpt}
//                 </p>

//                 <Link
//                   to={`/blog/${blog.slug}`}
//                   className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold gap-2 hover:gap-2.5 rounded-xl bg-gradient-to-r from-teal-200/20 to-slate-200/20 dark:from-slate-800/30 dark:to 20 backdrop-blur-md text-indigo-700 dark:text-indigo-300 shadow-[inset_2px_2px_5px_rgba(255,255,255,0.3),inset_-2px_-2px_5px_rgba(0,0,0,0.2)] hover:shadow-[0_4px_12px_rgba(99,102,241,0.4)] border border-transparent transition-all duration-300 ease-in-out"
//                 >
//                   Continue Reading
//                   <ArrowRight
//                     size={16}
//                     className="text-indigo-700 dark:text-indigo-300"
//                   />
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default RelatedBlogs;

import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  CalendarClock,
  ArrowRight,
} from "lucide-react";

const RelatedBlogs = ({ currentId, blogs }) => {
  const [loadedImages, setLoadedImages] = useState({});
  const [errorImages, setErrorImages] = useState({});
  const scrollRef = useRef(null);

  const related = blogs.filter((b) => b.id !== currentId);

  // Track if scroll buttons should be disabled
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Detect mobile
  const isMobile = window.matchMedia("(max-width: 640px)").matches;

  // =====================
  // Scroll Logic (Desktop)
  // =====================
  const scroll = (direction) => {
    if (isMobile) return; // buttons disabled on mobile

    const el = scrollRef.current;
    if (!el) return;

    const scrollAmount = el.clientWidth * 0.8;
    const maxScroll = el.scrollWidth - el.clientWidth;

    let next =
      direction === "left"
        ? el.scrollLeft - scrollAmount
        : el.scrollLeft + scrollAmount;

    next = Math.max(0, Math.min(next, maxScroll));

    el.scrollTo({ left: next, behavior: "smooth" });
  };

  // =========================
  // Update button states
  // =========================
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const update = () => {
      setCanScrollLeft(el.scrollLeft > 0);
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
    };

    update();
    el.addEventListener("scroll", update);
    return () => el.removeEventListener("scroll", update);
  }, [related]);

  /*  // Scroll function
  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;

    const scrollAmount = el.clientWidth * 0.8;
    const maxScroll = el.scrollWidth - el.clientWidth;

    // Calculate next scroll position
    let nextScroll =
      direction === "left"
        ? el.scrollLeft - scrollAmount
        : el.scrollLeft + scrollAmount;

    nextScroll = Math.max(0, Math.min(nextScroll, maxScroll));

    el.scrollTo({ left: nextScroll, behavior: "smooth" });

    // Update button state immediately
    setCanScrollLeft(nextScroll > 0);
    setCanScrollRight(nextScroll < maxScroll - 1);
  };

  // Update button states on manual scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const updateScroll = () => {
      setCanScrollLeft(el.scrollLeft > 0);
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
    };

    el.addEventListener("scroll", updateScroll);
    updateScroll();

    return () => el.removeEventListener("scroll", updateScroll);
  }, [related]); */

  return (
    <section className="mt-12">
      <div className="container mx-auto px-4">
        {/* ===== Header & Scroll Buttons ===== */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Explore Related{" "}
            <span className="text-primary dark:text-muted-foreground">
              Content
            </span>
          </h2>

          <div className="flex space-x-2">
            <button
              disabled={!canScrollLeft}
              onClick={() => scroll("left")}
              className="p-2 glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-6 h-6 text-primary" />
            </button>

            <button
              disabled={!canScrollRight}
              onClick={() => scroll("right")}
              className="p-2 glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-6 h-6 text-primary" />
            </button>
          </div>
        </div>

        {/* ===== Blog Cards ===== */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory touch-pan-x overscroll-x-contain"
        >
          {related.map((blog) => (
            <div
              key={blog.id}
              className="w-[90%] sm:w-[308px] flex-shrink-0 snap-start rounded-xl border border-border bg-background hover:shadow-lg hover:-translate-y-1 transition-transform duration-300"
            >
              {/* ===== Image ===== */}
              <div
                className={`w-full h-44 rounded-t-xl overflow-hidden ${
                  !loadedImages[blog.id] ? "bg-primary/20 animate-pulse" : ""
                }`}
              >
                {!errorImages[blog.id] && blog.featured_image?.url ? (
                  <img
                    src={`${blog.featured_image.url}?f_auto&fm=webp&q=60&w=400&fit=crop`}
                    alt={blog.title}
                    loading="lazy"
                    className={`w-full h-full object-cover transition-all duration-500 ease-in-out ${
                      loadedImages[blog.id] ? "opacity-100" : "opacity-0"
                    }`}
                    onLoad={() =>
                      setLoadedImages((prev) => ({ ...prev, [blog.id]: true }))
                    }
                    onError={() =>
                      setErrorImages((prev) => ({ ...prev, [blog.id]: true }))
                    }
                  />
                ) : (
                  <img
                    src="/productNoImage.png"
                    alt="No image available"
                    loading="lazy"
                    className="w-full h-full object-cover transition-all duration-500 ease-in-out opacity-100"
                    onLoad={() =>
                      setLoadedImages((prev) => ({ ...prev, [blog.id]: true }))
                    }
                  />
                )}
              </div>

              {/* ===== Blog Info ===== */}
              <div className="p-5">
                <div className="flex flex-wrap items-center gap-2 text-muted-foreground font-medium mb-2">
                  <p className="text-xs flex items-center gap-1">
                    <CalendarClock className="w-3.5 h-3.5" />
                    {new Date(
                      blog.created_at === blog.updated_at
                        ? blog.created_at
                        : blog.updated_at,
                    ).toLocaleString("en-US", {
                      weekday: "short",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                      hour12: false,
                    })}
                  </p>

                  {blog.created_at !== blog.updated_at && (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60" />
                      <span className="text-xs flex items-center">Edited</span>
                    </>
                  )}
                </div>

                <h3 className="text-primary font-semibold mb-2 line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-sm font-medium text-muted-foreground line-clamp-2 mb-4">
                  {blog.excerpt}
                </p>

                <Link
                  to={`/blog/${blog.slug}`}
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold gap-2 rounded-xl bg-gradient-to-r from-teal-200/20 to-slate-200/20 dark:from-slate-800/30 dark:to 20 backdrop-blur-md text-indigo-700 dark:text-indigo-300 shadow-[inset_2px_2px_5px_rgba(255,255,255,0.3),inset_-2px_-2px_5px_rgba(0,0,0,0.2)] hover:shadow-[0_4px_12px_rgba(99,102,241,0.4)] border border-transparent transition-all duration-300 ease-in-out"
                >
                  Continue Reading{" "}
                  <ArrowRight
                    size={16}
                    className="text-indigo-700 dark:text-indigo-300"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedBlogs;

/* Button
  <Link
    to={`/blog/${blog.slug}`}
    className="inline-flex items-center px-5 py-2 text-sm font-semibold backdrop-blur-md rounded-xl shadow-md gap-2 hover:gap-3 border bg-gradient-to-r from-teal-600/30 to-emerald-500/10 hover:bg-gradient-to-l border-slate-300 text-indigo-700 dark:bg-gradient-to-r dark:from-white/20 dark:to-white/10 dark:hover:bg-gradient-to-l dark:border-white/20 dark:text-indigo-300 transition-all duration-300 "

    className="inline-flex items-center px-5 py-2 text-sm font-semibold
      backdrop-blur-md rounded-xl shadow-md gap-2 hover:gap-3
      border bg-gradient-to-r from-teal-600/30 to-emerald-500/10
      hover:bg-gradient-to-l border-slate-300
      text-indigo-700 dark:bg-gradient-to-r dark:from-white/20
      dark:to-white/10 dark:hover:bg-gradient-to-l
      dark:border-white/20 dark:text-indigo-300
      transition-all duration-300"

    className="inline-flex items-center justify-center px-6 py-3 mt-4
      text-sm sm:text-base font-semibold rounded-xl
      bg-white/15 dark:bg-white/5
      backdrop-blur-lg
      border border-white/30 dark:border-white/20
      text-gray-800 dark:text-gray-100
      shadow-md hover:shadow-lg
      transition-colors duration-300 ease-in-out
      relative overflow-hidden
      before:absolute before:inset-0 before:rounded-xl
      before:border before:border-transparent
      before:bg-gradient-to-r before:from-indigo-500 before:via-purple-500 before:to-pink-500
      before:opacity-25 hover:before:opacity-50"

    className="inline-flex items-center justify-center px-6 py-3 mt-4
      text-sm sm:text-base font-semibold rounded-xl
      bg-gradient-to-r from-slate-50/30 to-slate-200/20 dark:from-slate-800/30 dark:to-slate-900/20
      backdrop-blur-md
      text-gray-800 dark:text-gray-100
      shadow-[inset_2px_2px_5px_rgba(255,255,255,0.3),inset_-2px_-2px_5px_rgba(0,0,0,0.2)]
      hover:shadow-[0_4px_12px_rgba(99,102,241,0.4)]
      border border-transparent
      transition-all duration-300 ease-in-out"
  >
    Continue Reading
    <ArrowRight
      size={16}
      className="text-indigo-700 dark:text-indigo-300"
    />
  </Link>
*/

/* Button
  <Link
    to={`/blog/${blog.slug}`}
    className="inline-flex items-center text-sm font-semibold text-primary gap-1 hover:gap-2 transition-all"
  >
    Continue Reading <ArrowRight size={16} />
  </Link>

  <Link
    to={`/blog/${blog.slug}`}
    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl font-semibold text-sm
    bg-white/40 backdrop-blur-md border border-gray-200 shadow-md
    text-indigo-700 hover:bg-white/60 hover:gap-3 transition-all duration-300
    dark:bg-white/10 dark:border-white/20 dark:text-indigo-300 dark:hover:bg-white/20"
  >
    Continue Reading
    <ArrowRight
      size={16}
      className="text-indigo-700 dark:text-indigo-300"
    />
  </Link>

  <Link
    to={`/blog/${blog.slug}`}
    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl font-semibold text-sm bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-md border border-white/30 shadow-lg hover:shadow-indigo-500/40 text-primary hover:bg-gradient-to-l hover:gap-3 transition-all duration-300"
  >
    Continue Reading
    <ArrowRight size={16} className="text-primary" />
  </Link>
*/

/*  Guard against missing values
{blog?.created_at &&
  new Date(
    blog.created_at === blog.updated_at ? blog.created_at : blog.updated_at
  ).toLocaleString("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
  })}
*/

/* min-w-[310px] and max-w-[310px] together is valid, but it’s a bit redundant. Let me break it down:

🔍 What’s Happening
- min-w-[310px] → ensures the card never shrinks below 310px.
- max-w-[310px] → ensures the card never grows beyond 310px.
- Together → the card is locked at exactly 310px width.
So yes, it works fine — but if your intent is a fixed width, you can simplify it.

🔧 Cleaner Alternatives
- Fixed width:
className="w-[310px] rounded-xl border border-border bg-background hover:shadow-lg hover:-translate-y-1 transition duration-300"
→ Equivalent to min+max, but cleaner.

- Flexible but capped:
className="min-w-[310px] max-w-sm rounded-xl border border-border bg-background hover:shadow-lg hover:-translate-y-1 transition duration-300"
→ Card won’t shrink below 310px, but can grow up to max-w-sm (~640px).

- Responsive grid style:
className="w-full sm:w-[310px] rounded-xl border border-border bg-background hover:shadow-lg hover:-translate-y-1 transition duration-300"
→ Full width on mobile, fixed 310px on larger screens.

🎯 Recommendation
- If you want strict fixed width → use w-[310px].
- If you want flexibility with limits → keep min-w and max-w but set different values.
- If you want responsive cards → combine w-full with breakpoints (sm:w-[310px]).

*/
