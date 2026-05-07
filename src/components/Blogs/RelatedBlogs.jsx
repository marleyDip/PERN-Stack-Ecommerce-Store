import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  CalendarClock,
  ArrowRight,
} from "lucide-react";

const RelatedBlogs = ({ currentId, blogs }) => {
  const scrollRef = useRef(null);

  const related = blogs.filter((b) => b.id !== currentId);

  const [loadedImages, setLoadedImages] = useState({});
  const [errorImages, setErrorImages] = useState({});

  // Track if scroll buttons should be disabled
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Detect mobile
  // const isMobile = window.matchMedia("(max-width: 640px)").matches;

  // Responsive state (safe SSR + reactive)
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 640);
    checkMobile();

    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // ======================
  // Scroll Logic (Desktop)
  // ======================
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

  // ====================
  // Update button states
  // ====================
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

          {/* Desktop buttons only */}
          {!isMobile && (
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
          )}
        </div>

        {/* ===== Blog Cards ===== */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 py-2 scrollbar-hide"
        >
          {related.map((blog) => (
            <div
              key={blog.id}
              className="w-[90%] sm:w-[308px] flex-shrink-0 snap-start rounded-xl border border-border bg-background hover:shadow-lg hover:-translate-y-1.5 transition-transform duration-300 overflow-hidden"
            >
              {/* ===== Image ===== */}
              <div
                className={`w-full h-44 rounded-t-xl ${
                  !loadedImages[blog.id] ? "bg-primary/20 animate-pulse" : ""
                }`}
              >
                {!errorImages[blog.id] && blog.featured_image?.url ? (
                  <img
                    // src={`${blog.featured_image.url}?f_auto&fm=webp&q=60&w=400&fit=crop`}
                    src={blog.featured_image.url}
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

/* // Before
className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory touch-pan-x overscroll-x-contain"

Here, overscroll-x-contain blocking touch scrolling horizontally on mobile.
snap-mandatory too aggressiveTry snap-proximity instead

// After
className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-proximity touch-pan-x touch-pan-y"

Also make sure the parent container doesn't have overflow-hidden set - that's another common culprit that silently kills horizontal scroll on mobile.
*/
