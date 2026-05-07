import Lottie from "lottie-react";
import loadingAnimation from "../assets/No-Data.json";
import { Loader, OctagonAlert } from "lucide-react";

import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { axiosInstance } from "../lib/axios";
import { useLocation, useNavigate } from "react-router-dom";

import BlogCard from "../components/Blogs/BlogCard";
import Pagination from "../components/common/Pagination";
import MobileSelect from "../components/common/MobileSelect";
import { buildSEO } from "../utils/seo";
import AppHelmet from "../components/AppHelmet";

const Blogs = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const blogGridRef = useRef(null);
  const isFirstRender = useRef(true);

  // ==================
  // URL PARAMS (CLEAN)
  // ==================
  const searchParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search],
  );

  const initialState = useMemo(
    () => ({
      tags: searchParams.get("tags")?.split(",") || [],
      exclude: searchParams.get("exclude")?.split(",") || [],
      mode: searchParams.get("mode") || "any",
      page: parseInt(searchParams.get("page") || "1", 10),
    }),
    [searchParams],
  );

  // =====
  // STATE
  // =====
  const [blogs, setBlogs] = useState([]);
  const [tags, setTags] = useState([]);

  const [selectedTags, setSelectedTags] = useState(initialState.tags);
  const [excludeTags, setExcludeTags] = useState(initialState.exclude);
  const [matchMode, setMatchMode] = useState(initialState.mode);
  const [currentPage, setCurrentPage] = useState(initialState.page);

  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("Loading Blogs…");

  // ================
  // Fetch tags once
  // ===============
  useEffect(() => {
    const fetchTags = async () => {
      try {
        const res = await axiosInstance.get("/blog/getAllTags?published=true");

        // console.log("TAGS RESPONSE:", res.data);

        setTags(res.data?.tags || []);
      } catch (err) {
        console.error("Tag fetch error:", err);
        setTags([]);
      }
    };

    fetchTags();
  }, []);

  // =================================
  // Fetch All Blogs With Total pages
  // Append Here Tags
  // =================================
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setBlogs([]); // moved here

        const res = await axiosInstance.get(
          "/blog/getAllBlogsWithMultipleTagsMatchModeExcludeTags",
          {
            params: {
              page: currentPage,
              limit: 6,
              publishedOnly: true,
              tags: selectedTags.length ? selectedTags.join(",") : undefined,
              matchMode: selectedTags.length ? matchMode : undefined,
              exclude: excludeTags.length ? excludeTags.join(",") : undefined,
            },
          },
        );

        // console.log("BLOGS RESPONSE:", res.data);

        setBlogs(res.data?.blogs || []);
        setTotalPages(res.data?.totalPages || 1);
      } catch (err) {
        console.error("Blog fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [currentPage, selectedTags, matchMode, excludeTags]);

  // ===================================
  // blogs?tags=ai,ecommerce&exclude=seo,ux&matchMode=all&page=2
  // Sync state → URL
  // ==================================
  useEffect(() => {
    const params = new URLSearchParams();

    if (selectedTags.length) params.set("tags", selectedTags.join(","));

    if (excludeTags.length) params.set("exclude", excludeTags.join(","));

    if (matchMode) params.set("mode", matchMode);

    if (currentPage) params.set("page", currentPage);

    const newUrl = `${location.pathname}?${params.toString()}`;

    if (newUrl !== location.pathname + location.search) {
      navigate(newUrl, { replace: true });
    }
  }, [
    selectedTags,
    excludeTags,
    matchMode,
    currentPage,
    navigate,
    location.pathname,
    location.search,
  ]);

  // ====================
  // Scroll View To Blogs
  // ====================
  useEffect(() => {
    // First render
    if (isFirstRender.current) {
      //If user came with query tags, scroll immediately
      if (selectedTags.length > 0 && blogGridRef.current) {
        blogGridRef.current.scrollIntoView({
          behavior: "auto", // instant jump
          block: "start", // respects scroll-mt in Tailwind
        });
      }

      // Skip scroll on first load
      isFirstRender.current = false;
      return;
    }

    // Scroll only on subsequent changes (page, filters, exclude, matchMode)
    if (blogGridRef.current) {
      blogGridRef.current.scrollIntoView({
        behavior: "smooth", // animated scroll
        block: "start", // respects scroll-mt in Tailwind
      });
    }
  }, [currentPage, selectedTags, excludeTags, matchMode, blogs]);

  // =================
  // HANDLERS (STABLE)
  // =================
  const toggleTag = useCallback((tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );

    setCurrentPage(1);
  }, []);

  const toggleExclude = useCallback((tag) => {
    setExcludeTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );

    setCurrentPage(1);
  }, []);

  // =======
  // Loading
  // =======
  useEffect(() => {
    if (
      selectedTags.length > 0 ||
      excludeTags.length > 0 ||
      matchMode !== "any"
    ) {
      setLoadingText("Filtering Blogs…");
      setCurrentPage(1);
    }
  }, [selectedTags, excludeTags, matchMode]);

  useEffect(() => {
    if (currentPage > 1) {
      setLoadingText("Loading More Blogs…");
    }
  }, [currentPage]);

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 min-h-screen">
        <Loader className="size-10 animate-spin" />
        <p className="text-muted-foreground text-base sm:text-lg font-bold text-center">
          {loadingText}
        </p>
      </div>
    );
  }

  // ===
  // SEO
  // ===
  const seo = buildSEO({
    type: "blogs",
    tags: selectedTags.join(","),
    excludeTags: excludeTags.join(","),
    page: currentPage,
  });

  const isFilteredPage = currentPage > 1;

  return (
    <>
      {/* ===== SEO Meta Tags ===== */}
      <AppHelmet
        key={location.pathname + location.search}
        {...seo}
        noIndex={isFilteredPage}
      />

      {/* ===== Blog Section ===== */}
      <section className="min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-16">
          {/*===== Header ===== */}
          <div className="text-center mb-20">
            <div className="flex flex-col items-center justify-center text-center mb-6">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-1.5">
                Our Blog
              </h1>

              <div className="h-[3px] w-16 md:w-24 lg:w-32 bg-gradient-to-r from-indigo-600 to-[#DDD9FF]" />
            </div>

            <h2 className="text-xl md:text-2xl lg:text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-yellow-500 text-transparent bg-clip-text">
              Fresh perspectives, useful tips, and stories worth reading.
            </h2>

            <p className="max-w-3xl text-sm md:text-base lg:text-lg mx-auto font-medium text-muted-foreground">
              Explore{" "}
              <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
                thoughtful articles, product updates, and behind-the-scenes
                stories
              </span>{" "}
              to inform, inspire, and keep you connected with what matters.
            </p>
          </div>

          {/* ===== All Blogs with pagination, filtering ===== */}
          {blogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center col-span-full py-20">
              <Lottie
                animationData={loadingAnimation}
                loop
                className="w-64 h-64 sm:w-96 sm:h-96"
              />

              <p className="text-muted-foreground text-base sm:text-lg font-bold text-center">
                No blogs found!
              </p>
            </div>
          ) : (
            <div
              ref={blogGridRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12 scroll-mt-24"
            >
              {blogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          )}

          {/* ===== Tag Filter Bar ===== */}
          {tags.length > 0 && (
            <>
              {/* ===== Small to large screens (dropdowns) ===== */}
              <div className="xl:hidden mb-6 gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {/* Match Mode */}
                  <MobileSelect
                    options={["any", "all"]}
                    selected={[matchMode]}
                    onChange={(val) => setMatchMode(val[0])}
                    placeholder="Match Mode"
                  />

                  {/* Included Tags */}
                  <MobileSelect
                    options={tags}
                    selected={selectedTags}
                    onChange={setSelectedTags}
                    multiple
                    placeholder="Select Tags"
                  />

                  {/* Excluded Tags */}
                  <MobileSelect
                    options={tags}
                    selected={excludeTags}
                    onChange={setExcludeTags}
                    multiple
                    placeholder="Exclude Tags"
                  />
                </div>

                {/* Clear Button */}
                <div className="flex flex-wrap mt-2 gap-2">
                  {selectedTags.length > 0 && (
                    <button
                      onClick={() => {
                        setSelectedTags([]);
                      }}
                      className="clearButtonMobile bg-green-200 text-green-800 border-green-300 hover:bg-green-300"
                    >
                      Clear Included
                    </button>
                  )}

                  {excludeTags.length > 0 && (
                    <button
                      onClick={() => {
                        setExcludeTags([]);
                      }}
                      className="clearButtonMobile bg-amber-200 text-amber-800 border-amber-300 hover:bg-amber-300"
                    >
                      Clear Excluded
                    </button>
                  )}
                </div>
              </div>

              {/* ===== Extra large screens (inline buttons) ===== */}
              <div className="space-y-6 mb-8 hidden xl:block">
                {/* Tag Selection */}
                {/* <div className="flex flex-wrap gap-2 justify-center sm:justify-start"> */}

                <div className="flex flex-wrap gap-2">
                  {/* Filter Tooltip */}
                  <div className="flex items-center gap-2 relative group">
                    {/* Info icon */}
                    <div className="tooltipInfoButton bg-white/60 dark:bg-black/40 hover:bg-white/80 dark:hover:bg-black/60">
                      <OctagonAlert className="w-8 h-8 text-neutral-700 dark:text-neutral-200" />
                    </div>

                    {/* Tooltip */}
                    <div className="tooltipButton">
                      <p className="font-semibold">Filter Conditions</p>

                      <div className="bg-white/10 rounded-md p-2 font-medium">
                        <span className="font-bold">Tags:</span> Blogs must
                        contain selected tags
                      </div>

                      <div className="bg-white/10 rounded-md p-2 font-medium">
                        <span className="font-bold">Match ANY:</span> Blog can
                        have at least one selected tag
                      </div>

                      <div className="bg-white/10 rounded-md p-2 font-medium">
                        <span className="font-bold">Match ALL:</span> Blog must
                        contain all selected tags
                      </div>

                      <div className="bg-white/10 rounded-md p-2 font-medium">
                        <span className="font-bold">Exclude:</span> Blogs must
                        NOT contain excluded tags
                      </div>
                    </div>
                  </div>

                  {/* All Button */}
                  <button
                    onClick={() => {
                      setSelectedTags([]);
                      setCurrentPage(1);
                    }}
                    className={`baseButton rounded-lg
                    ${selectedTags.length === 0 ? "normalButton" : "hoverButton"}
                  `}
                  >
                    All
                  </button>

                  {/* Tags */}
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`baseButton rounded-full capitalize
                      ${
                        selectedTags.includes(tag)
                          ? "normalButton border-indigo-500"
                          : "border-gray-300 text-gray-700 hover:border-indigo-400 hover:shadow-md hover:text-indigo-600"
                      }
                    `}
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                {/* Match Mode Toggle */}
                <div className="flex gap-3">
                  {/* Match Mode - any */}
                  <button
                    onClick={() => setMatchMode("any")}
                    className={`baseButton rounded-lg
                    ${matchMode === "any" ? "normalButton" : "hoverButton"}
                  `}
                  >
                    Match ANY
                  </button>

                  {/* Match Mode - all */}
                  <button
                    onClick={() => setMatchMode("all")}
                    className={`baseButton rounded-lg
                    ${matchMode === "all" ? "normalButton" : "hoverButton"}
                  `}
                  >
                    Match ALL
                  </button>
                </div>

                {/* Exclude Tags */}
                <div className="flex flex-wrap gap-2">
                  <span className="font-medium w-full sm:w-auto text-center sm:text-left flex justify-center items-center">
                    Exclude:
                  </span>

                  {/* Tags */}
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleExclude(tag)}
                      className={`baseButton rounded-full capitalize
                      ${
                        excludeTags.includes(tag)
                          ? "border-red-500 bg-red-500 text-white shadow-lg shadow-red-500/40"
                          : "border-gray-300 text-gray-700 hover:border-red-400 hover:shadow-md hover:text-red-600"
                      }
                    `}
                    >
                      {tag}
                    </button>
                  ))}

                  {/* Clear Button */}
                  {excludeTags.length > 1 && (
                    <button
                      onClick={() => {
                        setExcludeTags([]);
                        setCurrentPage(1);
                      }}
                      className="clearButton"
                    >
                      Clear All
                    </button>
                  )}
                </div>
              </div>
            </>
          )}

          {/* ===== Pagination ===== */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </section>
    </>
  );
};

export default Blogs;
