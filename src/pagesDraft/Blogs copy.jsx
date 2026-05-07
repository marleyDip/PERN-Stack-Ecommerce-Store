import Lottie from "lottie-react";
import loadingAnimation from "../assets/No-Data.json";
import { Loader, OctagonAlert } from "lucide-react";

import { useEffect, useState, useRef, useMemo } from "react";
import { axiosInstance } from "../lib/axios";
import { useLocation, useNavigate } from "react-router-dom";

import BlogCard from "../components/Blogs/BlogCard";

import Pagination from "../components/common/Pagination";
import MobileSelect from "../components/common/MobileSelect";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [tags, setTags] = useState([]);

  const navigate = useNavigate();
  const location = useLocation();

  // const queryParams = new URLSearchParams(location.search);
  //const initialTags = queryParams.get("tags")?.split(",") || [];
  //const initialExclude = queryParams.get("exclude")?.split(",") || [];
  //const initialMatchMode = queryParams.get("matchMode") || "any";
  //const initialPage = parseInt(queryParams.get("page") || "1", 10);

  // =========================
  // Parse Query (Simplified)
  // =========================
  // const query = new URLSearchParams(location.search);

  // const [selectedTags, setSelectedTags] = useState(
  //   query.get("tags")?.split(",") || [],
  // );
  // const [excludeTags, setExcludeTags] = useState(
  //   query.get("exclude")?.split(",") || [],
  // );
  // const [matchMode, setMatchMode] = useState(query.get("matchMode") || "any");
  // const [currentPage, setCurrentPage] = useState(
  //   parseInt(query.get("page") || "1", 10),
  // );

  const useQuery = () => {
    const { search } = useLocation();
    return useMemo(() => new URLSearchParams(search), [search]);
  };

  // Parse initial query params
  const query = useQuery();
  const initialTags = query.get("tags")?.split(",") || [];
  const initialExclude = query.get("exclude")?.split(",") || [];
  const initialMatchMode = query.get("matchMode") || "any";
  const initialPage = parseInt(query.get("page") || "1", 10);

  //console.log("Initial Tags", initialTags);

  // state
  const [selectedTags, setSelectedTags] = useState(initialTags);
  const [excludeTags, setExcludeTags] = useState(initialExclude);
  const [matchMode, setMatchMode] = useState(initialMatchMode);
  const [currentPage, setCurrentPage] = useState(initialPage);

  //const [selectedTags, setSelectedTags] = useState("");
  //const [matchMode, setMatchMode] = useState("any"); // or "all"
  //const [excludeTags, setExcludeTags] = useState([]);
  //const [currentPage, setCurrentPage] = useState(1); // current page

  const [totalPages, setTotalPages] = useState(1); // total pages from backend
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("Loading Blogs…");
  const blogGridRef = useRef(null);
  const isFirstRender = useRef(true);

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

  //console.log("The Tags Are", tags);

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

  // useEffect(() => {
  //   const fetchBlogs = async () => {
  //     try {
  //       setLoading(true);

  //       let url = `/blog/getAllBlogsWithMultipleTagsMatchModeExcludeTags?page=${currentPage}&limit=6&publishedOnly=true`;

  //       // console.log(selectedTags, matchMode);

  //       if (selectedTags.length > 0) {
  //         url += `&tags=${selectedTags.join(",")}`;
  //         url += `&matchMode=${matchMode}`;
  //       }

  //       // console.log(excludeTags);

  //       if (excludeTags.length > 0) {
  //         url += `&exclude=${excludeTags.join(",")}`;
  //       }

  //       const res = await axiosInstance.get(url);
  //       // console.log("Fetch All Blogs", res);

  //       setBlogs(res.data.blogs || []);
  //       setTotalPages(res.data.totalPages || 1);
  //     } catch (err) {
  //       console.error("Error fetching blogs:", err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchBlogs();
  // }, [currentPage, selectedTags, matchMode, excludeTags]);

  // ===========================================
  // Clear blogs immediately when filters change
  // ===========================================
  // useEffect(() => {
  //   setBlogs([]);
  // }, [selectedTags, matchMode, excludeTags]);

  // ============================================
  // blogs?tags=ai,ecommerce&exclude=seo,ux&matchMode=all&page=2
  // Sync state → URL
  // =============================================
  useEffect(() => {
    const params = new URLSearchParams();

    if (selectedTags.length > 0) params.set("tags", selectedTags.join(","));
    if (excludeTags.length > 0) params.set("exclude", excludeTags.join(","));
    if (matchMode) params.set("matchMode", matchMode);
    if (currentPage > 1) params.set("page", currentPage);

    // navigate(`${location.pathname}?${params.toString()}`, { replace: true });

    const newUrl = `${location.pathname}?${params.toString()}`;

    if (newUrl !== location.pathname + location.search) {
      navigate(newUrl, { replace: true });
    }
  }, [selectedTags, excludeTags, matchMode, currentPage, navigate, location]);

  //console.log("Tags is case-sensitive case", tags);
  //console.log("After Select Tags case-sensitive case", selectedTags);

  //console.log(selectedTags.length);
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
  //}, [currentPage, selectedTags, excludeTags, matchMode]);

  // =======
  // Loading
  // =======
  // useEffect(() => {
  //   setLoadingText("Loading blogs…");
  // }, []);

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

  return (
    <section className="min-h-screen bg-background py-20">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-16">
        {/* Header */}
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

        {/* All Blogs with pagination, filtering */}
        {blogs.length === 0 && !loading ? (
          // Blogs not found
          <div className="flex flex-col items-center justify-center col-span-full py-20">
            <Lottie
              animationData={loadingAnimation}
              loop
              className="w-64 h-64 sm:w-96 sm:h-96"
            />
          </div>
        ) : (
          // Blog Grid with ref
          <div
            ref={blogGridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12 scroll-mt-24"
          >
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        )}

        {/* No blogs */}
        {/* {!loading && blogs.length === 0 && (
          <div className="flex flex-col items-center justify-center col-span-full py-20">
            <Lottie
              animationData={loadingAnimation}
              loop
              className="w-64 h-64 sm:w-96 sm:h-96"
            />
          </div>
        )} */}

        {/* Blog Grid */}
        {/* {!loading && blogs.length > 0 && (
          <div
            ref={blogGridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12 scroll-mt-24"
          >
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        )} */}

        {/* ===== Tag Filter Bar ===== */}
        {/* block = Always starts on a new line.
        inline-block = Appears on the same line as other elements. */}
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
                      <span className="font-bold">Exclude:</span> Blogs must NOT
                      contain excluded tags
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
                    onClick={() => {
                      setSelectedTags((prev) =>
                        prev.includes(tag)
                          ? prev.filter((t) => t !== tag)
                          : [...prev, tag],
                      );
                      setCurrentPage(1);
                    }}
                    className={`baseButton rounded-full capitalize
                      ${
                        selectedTags.includes(tag)
                          ? "normalButton border-indigo-500"
                          : "border-gray-300 text-gray-700 hover:border-indigo-400 hover:shadow-md hover:text-indigo-600"
                      }
                    `}
                  >
                    {tag}
                    {/* {tag.charAt(0).toUpperCase() + tag.slice(1)} */}
                  </button>
                ))}
              </div>

              {/* Match Mode Toggle */}
              {/* <div className="flex flex-col sm:flex-row gap-3 justify-center sm:justify-start"> */}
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
                    onClick={() => {
                      setExcludeTags((prev) =>
                        prev.includes(tag)
                          ? prev.filter((t) => t !== tag)
                          : [...prev, tag],
                      );
                      setCurrentPage(1);
                    }}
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
                    {/* {excludeTags.length > 1 ? "Clear All" : "Clear"} */}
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
  );
};

export default Blogs;

/* Tag Filter
<div className="mb-6">
  === Mobile: Select
  <div className="sm:hidden">
    <label className="block text-sm font-medium mb-2">Tags</label>
    <select
      multiple
      value={selectedTags}
      onChange={(e) => {
        const options = Array.from(e.target.selectedOptions).map(
          (opt) => opt.value
        );
        setSelectedTags(options);
        setCurrentPage(1);
      }}
      className="w-full border rounded-lg p-2 text-sm"
    >
      {tags.map((tag) => (
        <option key={tag} value={tag}>
          {tag}
        </option>
      ))}
    </select>
  </div>

  === Desktop: Buttons
  <div className="hidden sm:flex flex-wrap gap-2">
    <button
      onClick={() => {
        setSelectedTags([]);
        setCurrentPage(1);
      }}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300
        ${
          selectedTags.length === 0
            ? "bg-indigo-600 text-white shadow-xl shadow-indigo-500/40"
            : "bg-black dark:bg-white text-stone-300 dark:text-gray-700 border border-gray-300 hover:shadow-md hover:text-indigo-300 dark:hover:text-indigo-600"
        }
      `}
    >
      All
    </button>
    {tags.map((tag) => (
      <button
        key={tag}
        onClick={() => {
          setSelectedTags((prev) =>
            prev.includes(tag)
              ? prev.filter((t) => t !== tag)
              : [...prev, tag]
          );
          setCurrentPage(1);
        }}
        className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-300
          ${
            selectedTags.includes(tag)
              ? "border-indigo-500 bg-indigo-500 text-white shadow-lg shadow-indigo-500/40"
              : "border-gray-300 text-gray-700 hover:border-indigo-400 hover:shadow-md hover:text-indigo-600"
          }
        `}
      >
        {tag}
      </button>
    ))}
  </div>
</div>

=== Exclude Filter
<div className="mb-6">
   Mobile: Select
  <div className="sm:hidden">
    <label className="block text-sm font-medium mb-2">Exclude Tags</label>
    <select
      multiple
      value={excludeTags}
      onChange={(e) => {
        const options = Array.from(e.target.selectedOptions).map(
          (opt) => opt.value
        );
        setExcludeTags(options);
        setCurrentPage(1);
      }}
      className="w-full border rounded-lg p-2 text-sm"
    >
      {tags.map((tag) => (
        <option key={tag} value={tag}>
          {tag}
        </option>
      ))}
    </select>
  </div>

  === Desktop: Buttons
  <div className="hidden sm:flex flex-wrap gap-2">
    <span className="font-medium">Exclude:</span>
    {tags.map((tag) => (
      <button
        key={tag}
        onClick={() => {
          setExcludeTags((prev) =>
            prev.includes(tag)
              ? prev.filter((t) => t !== tag)
              : [...prev, tag]
          );
          setCurrentPage(1);
        }}
        className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-300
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
  </div>
</div>
*/

/* <div className="flex flex-wrap gap-2 mb-8">
    <button
      onClick={() => {
        setSelectedTags("");
        setCurrentPage(1);
      }}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300
      ${
        selectedTags === ""
          ? "bg-indigo-600 text-white shadow-xl shadow-indigo-500/40"
          : "bg-black dark:bg-white text-stone-300 dark:text-gray-700 border border-gray-300 hover:shadow-md hover:text-indigo-300 dark:hover:text-indigo-600"
      }
    `}
    >
      All
    </button>

    {tags.map((tag) => (
      <button
        key={tag}
        onClick={() => {
          setSelectedTags(
            (prev) =>
              prev.includes(tag)
                ? prev.filter((t) => t !== tag) // remove if already selected
                : [...prev, tag] // add if not selected
          );
          setCurrentPage(1);
        }}
        className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-300
          ${
            selectedTags.includes(tag)
              ? "border-indigo-500 bg-indigo-500 text-white shadow-lg shadow-indigo-500/40"
              : "border-gray-300 text-gray-700 hover:border-indigo-400 hover:shadow-md hover:text-indigo-600"
          }
        `}
      >
        {tag}
      </button>
    ))}

    <div className="flex gap-2 mb-4">
      <button
        onClick={() => setMatchMode("any")}
        className={`px-4 py-2 rounded-lg ${
          matchMode === "any"
            ? "bg-indigo-600 text-white"
            : "bg-gray-200"
        }`}
      >
        Match ANY
      </button>
      <button
        onClick={() => setMatchMode("all")}
        className={`px-4 py-2 rounded-lg ${
          matchMode === "all"
            ? "bg-indigo-600 text-white"
            : "bg-gray-200"
        }`}
      >
        Match ALL
      </button>
    </div>

    <div className="flex flex-wrap gap-2 mb-8">
      <span className="font-medium">Exclude:</span>
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => {
            setExcludeTags((prev) =>
              prev.includes(tag)
                ? prev.filter((t) => t !== tag)
                : [...prev, tag]
            );
            setCurrentPage(1);
          }}
          className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-300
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
    </div>
  </div>
*/

/* useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);

        // const res = await axiosInstance.get(
        //   `/blog/getAllBlogs?page=${currentPage}`
        // );
        // console.log("Fetching Blogs", res.data);

        let url = `/blog/getAllBlogs?page=${currentPage}`;
        if (selectedTag) url += `&tag=${selectedTag}`;

        const res = await axiosInstance.get(url);
        // console.log("Fetching Blogs", res.data);

        setBlogs(res.data.blogs || []);
        setTotalPages(res.data.totalPages || 1);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [currentPage, selectedTag]); // refetch when current page changes
*/

/* useRef Vs UseState

What useRef Is ---
  -> useRef creates a mutable object that React will keep the same between re‑renders.
  -> That object looks like { current: ... }.
  -> Unlike state (useState), changing a ref does not cause a re‑render.

Common Uses of useRef
1. Accessing DOM Elements
You can attach a ref to an element and directly interact with it:
  import { useRef, useEffect } from "react";

  function InputFocus() {
    const inputRef = useRef(null);

    useEffect(() => {
      // Focus the input when the component mounts
      inputRef.current.focus();
    }, []);

    return <input ref={inputRef} type="text" />;
  }
Here, inputRef.current points to the actual <input> DOM node.

2. Storing Values Between Renders
You can keep track of values without triggering a re‑render:
  function Timer() {
    const countRef = useRef(0);

    const increment = () => {
      countRef.current += 1;
      console.log("Current count:", countRef.current);
    };

    return <button onClick={increment}>Click</button>;
  }
  Unlike useState, updating countRef.current won’t re‑render the component.

3. Skipping First Render
Exactly like we used in your blog scroll logic:
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return; // skip scroll on first load
    }
    // scroll logic here
  }, [page]);

Key Takeaways
  -> useRef is like a “box” that survives re‑renders.
  -> .current holds the value (DOM node, number, object, etc.).
  -> Updating .current does not trigger a re‑render.
  -> Perfect for DOM access, timers, storing mutable values, or skipping initial effects.

Since you’re building a blog page with scroll behavior, useRef is exactly what you need to mark the blog grid element and control scroll position without messing with state.

=============================================================
let’s compare useRef vs useState side by side so you can see why one re‑renders and the other doesn’t.
useState Example
  import { useState } from "react";

  function CounterWithState() {
    const [count, setCount] = useState(0);

    console.log("Component re-rendered!");

    return (
      <div>
        <p>Count (state): {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
      </div>
    );
  }
  - Every time you click Increment, setCount updates state.
  - React re-renders the component to show the new value.
  - You’ll see "Component re-rendered!" logged each click.

useRef Example
  import { useRef } from "react";

  function CounterWithRef() {
    const countRef = useRef(0);

    console.log("Component rendered once!");

    const increment = () => {
      countRef.current += 1;
      console.log("Current ref value:", countRef.current);
    };

    return (
      <div>
        <p>Count (ref): {countRef.current}</p>
        <button onClick={increment}>Increment</button>
      </div>
    );
  }
  - countRef.current starts at 0.
  - Clicking Increment changes the value, but the component does not re-render.
  - The <p> won’t update automatically — you’ll only see the new value in the console.

Key Differences
Feature                  useState                            useRef
Triggers re-render?      Yes                                 No
Stores mutable value     Yes                                 Yes
Common use cases         UI updates, controlled inputs       DOM access, timers, skip first render, store
values without re-render

Takeaway
  -> Use useState when you want the UI to update automatically.
  -> Use useRef when you want to store or access something across renders without causing re-renders (like DOM nodes, timers, or flags)
*/

/* const blogs = [
  {
    id: 1,
    title: "How AI Is Transforming Online Shopping",
    slug: "checkout-optimization",
    image:
      "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?q=80&w=2000&auto=format&fit=crop",
    excerpt:
      "Discover how artificial intelligence is reshaping product discovery, recommendations, and customer experience in ecommerce.",
  },
  {
    id: 2,
    title: "Top Payment Gateways for Ecommerce in 2026",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2000&auto=format&fit=crop",
    excerpt:
      "A detailed comparison of popular payment gateways to help you choose the best solution for your online store.",
  },
  {
    id: 3,
    title: "How to Increase Conversion Rate in Your Store",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000&auto=format&fit=crop",
    excerpt:
      "Learn proven UX and CRO strategies that turn visitors into loyal customers and boost your revenue.",
  },
  {
    id: 4,
    title: "Inventory Management Tips for Growing Stores",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2000&auto=format&fit=crop",
    excerpt:
      "Avoid stockouts and overstocking with smart inventory techniques used by successful ecommerce brands.",
  },
  {
    id: 5,
    title: "Why Fast Checkout Matters More Than Ever",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2000&auto=format&fit=crop",
    excerpt:
      "Speed and simplicity are key—see how optimizing checkout can drastically reduce cart abandonment.",
  },
  {
    id: 6,
    title: "SEO Strategies That Drive Organic Sales",
    image:
      "https://images.unsplash.com/photo-1562577309-2592ab84b1bc?q=80&w=2000&auto=format&fit=crop",
    excerpt:
      "Master ecommerce SEO with practical techniques to rank product pages and attract high-intent buyers.",
  },
];
*/

/* Tag Filter Bar
  <div className="flex flex-wrap gap-2 mb-6">
    <button
      className={`px-3 py-1 rounded ${
        selectedTag === "" ? "bg-indigo-600 text-white" : "bg-gray-200"
      }`}
    >
      All
    </button>

  {tags.map((tag) => (
    <button
      key={tag}
      onClick={() => {
        setSelectedTag(tag);
        setCurrentPage(1);
      }}

      className={`px-3 py-1 rounded ${
        selectedTag === tag ? "bg-indigo-600 text-white" : "bg-gray-200"
      }`}

      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300${
        selectedTag === tag
          ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md scale-105"
          : "bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-indigo-400 hover:to-purple-400 hover:text-white"
      }`}

      className={`px-4 py-1.5 rounded-full backdrop-blur-md text-sm font-medium transition-all duration-300
        ${
          selectedTag === tag
            ? "bg-indigo-600/70 text-white shadow-lg shadow-indigo-500/40"
            : "bg-white/20 text-gray-800 hover:bg-indigo-500/30 hover:text-indigo-700"
        }
      `}
    >
      {tag}
    </button>
  ))}
</div>;
*/

/* const Blog = () => {
    const [blogs, setBlogs] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [tag, setTag] = useState(""); // optional tag filter

    useEffect(() => {
      const fetchBlogs = async () => {
        try {
          setLoading(true);

          // Build query string with page + optional tag
          let url = `/blog/getAllBlogs?page=${page}`;
          if (tag) {
            url += `&tag=${encodeURIComponent(tag)}`;
          }

          const res = await axiosInstance.get(url);

          setBlogs(res.data.blogs || []);
          setTotalPages(res.data.totalPages || 1);

          // Smooth scroll to top after fetching
          window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (err) {
          console.error("Error fetching blogs:", err);
        } finally {
          setLoading(false);
        }
      };

      fetchBlogs();
    }, [page, tag]); // refetch when page or tag changes

    return (
      <section>
        === Tag Filter Example ===
        <div className="mb-4">
          <input
            type="text"
            placeholder="Filter by tag (e.g. ai)"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="border px-2 py-1 rounded"
          />
        </div>
      </section>
    );
  };
export default Blog;
*/

/* const Blog = () => {
  const blogGridRef = useRef(null);

  === Using ref
  useEffect(() => {
    if (blogGridRef.current) {
      blogGridRef.current.scrollIntoView({
        behavior: "smooth",
    }
  }, [currentPage]);

  == Alternative: Offset Scroll
  useEffect(() => {
    window.scrollTo({
      top: document.getElementById("blog-section").offsetTop - 80,
      behavior: "smooth",
    });
  }, [currentPage, selectedTag]);

  return (
      <div
        id="blog-section"
        ref={blogGridRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-16 scroll-mt-20"
      >
        {blogs.length !== 0 ? (
          blogs.map((blog) => <BlogCard key={blog.id} blog={blog} />)
        ) : (

        )}
      </div>
    );
  };
*/

/* onClick={() => {
    setSelectedTags((prev) =>
      prev.includes(tag)
        ? prev.filter((t) => t !== tag)
        : [...prev, tag]
    );
  }}

Explanation
  - setSelectedTags((prev) => ...)
  - setSelectedTags updates your state.
  - prev is the previous state value (the array of currently selected tags).
  - Using the function form ensures you always work with the latest state.

  - prev.includes(tag)
  - Checks if the clicked tag is already in the selected tags array.
  - Returns true if it’s already selected, false if not.

  - If true → prev.filter((t) => t !== tag)
  - Removes the tag from the array.
  - Example: ["react","next","tailwind"] → click "next" → becomes ["react","tailwind"].

  - If false → [...prev, tag]
  - Adds the tag to the array.
  - Example: ["react","tailwind"] → click "next" → becomes ["react","tailwind","next"].

In Plain Words
This logic makes each tag toggleable:
  - If the tag is already selected → remove it.
  - If the tag is not selected → add it.
So clicking a tag acts like a switch: select/deselect.
*/
