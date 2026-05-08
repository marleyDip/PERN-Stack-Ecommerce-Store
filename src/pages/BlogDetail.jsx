import {
  Facebook,
  Twitter,
  Linkedin,
  Loader,
  Home,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";
import Lottie from "lottie-react";
import loadingAnimation from "../assets/Empty box.json";

import { useState, useEffect } from "react";
import { axiosInstance } from "../lib/axios";
import { useParams, Link, useLocation, useNavigate } from "react-router-dom";

import RelatedBlogs from "../components/Blogs/RelatedBlogs";
import BlogTime from "../components/Blogs/BlogTime";
import { buildSEO } from "../utils/seo";
import AppHelmet from "../components/AppHelmet";
import { buildBlogSchema } from "../utils/seoSchema";

const BlogDetail = () => {
  const { slug } = useParams(); // from URL
  const location = useLocation();
  const navigate = useNavigate();

  const handleBack = () => {
    // console.log("STATE:", location.state);

    if (location.state?.from) {
      navigate(location.state.from);
    } else {
      navigate("/blogs");
    }
  };

  // =====
  // State
  // =====
  const [currentBlogDetails, setCurrentBlogDetails] = useState({});
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadedImages, setLoadedImages] = useState({});
  const [selectedDetailTags, setSelectedDetailTags] = useState([]);

  // ==============================
  // Fetch blog details and related blogs based on slug
  // ==============================
  useEffect(() => {
    const fetchBlogDetails = async () => {
      try {
        setLoading(true);

        const res = await axiosInstance.get(
          `/blog/singleBlogWithRelated/${slug}`,
        );

        // console.log("Fetching Blogs", res.data);

        setCurrentBlogDetails(res.data.currentBlog || {});
        setRelatedBlogs(res.data.relatedBlogs || []);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogDetails();
  }, [slug]);

  // console.log("Images:", currentBlogDetails.images);

  // console.log(currentBlogDetails);
  //console.log(currentBlogDetails.tags.join(" "));

  // Find the blog that matches the slug
  //const blog = relatedBlogs.find((b) => b.slug === slug);

  // Track which images are loaded

  // =======
  // Loading
  // =======
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen gap-2">
        <Loader className="size-10 animate-spin" />
        <p className="text-muted-foreground text-base sm:text-lg font-semibold text-center">
          Blog Details...
        </p>
      </div>
    );
  }

  // =================
  // Blog Details null
  // =================
  if (!currentBlogDetails) {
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

  // ===
  // SEO
  // ===
  const seo = buildSEO({
    type: "blog",
    blog: currentBlogDetails,
  });

  return (
    <>
      {/* ===== SEO META ===== */}
      <AppHelmet
        key={currentBlogDetails?.id}
        {...seo}
        type="article"
        image={currentBlogDetails?.featured_image?.url}
        schema={buildBlogSchema(currentBlogDetails)}
      />

      {/* ===== BLOG CONTENT ===== */}
      <section className="min-h-screen py-20">
        <div className="container mx-auto px-4 max-w-5xl pb-8 md:pb-16">
          {/* ===== Blog Images ===== */}
          {currentBlogDetails.images?.length > 0 ? (
            <div className="w-full max-w-5xl mt-5 mb-10 mx-auto">
              {/* Mobile: show only one image (1st image in array) */}
              <div
                /* className={`sm:hidden h-[300px] w-full rounded-lg overflow-hidden${!loadedImages[`${currentBlogDetails.id}`] ? "bg-primary/20 animate-pulse" : ""}`} */
                className={`sm:hidden relative h-[300px] w-full rounded-2xl shadow-xl overflow-hidden ${loadedImages[`${currentBlogDetails.id}-0`] ? "shadow-indigo-600/40" : ""}`}
              >
                {/* Skeleton overlay */}
                {!loadedImages[`${currentBlogDetails.id}-0`] && (
                  <div className="absolute inset-0 bg-primary/20 animate-pulse z-10" />
                )}

                <img
                  // src={`${currentBlogDetails.images[0].url}?f_auto&fm=webp&q=60&w=400`}
                  src={currentBlogDetails.images[0].url}
                  alt={currentBlogDetails.title || "Blog image"}
                  className={`h-full w-full object-cover transition-opacity duration-500 ${
                    loadedImages[`${currentBlogDetails.id}-0`]
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                  loading="lazy"
                  onLoad={() =>
                    setLoadedImages((prev) => ({
                      ...prev,
                      [`${currentBlogDetails.id}-0`]: true,
                    }))
                  }
                />
              </div>

              {/* Desktop: show all images with hover effect */}
              <div className="hidden sm:flex gap-4 h-[400px] w-full">
                {currentBlogDetails.images.map((image, index) => {
                  const imageKey = `${currentBlogDetails.id}-${index}`;

                  // console.log("The Individual Image", image, index);

                  return (
                    <div
                      key={imageKey}
                      className={`relative group flex-1 overflow-hidden rounded-2xl shadow-xl transition-all duration-500 hover:flex-[3] ${!loadedImages[imageKey] ? "bg-primary/20 animate-pulse" : "shadow-indigo-600/40"}`}
                    >
                      <img
                        // src={`${image.url}?f_auto&fm=webp&q=60&w=400`}
                        src={image.url}
                        alt={`${currentBlogDetails.title} image ${index + 1}`}
                        className={`h-full w-full object-cover transition-opacity duration-500${loadedImages[imageKey] ? "opacity-100" : "opacity-0"}`}
                        loading="lazy"
                        onLoad={() =>
                          setLoadedImages((prev) => ({
                            ...prev,
                            [imageKey]: true,
                          }))
                        }
                      />

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t after:from-black/30 via-transparent to-transparent after:opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Fallback Image */
            <>
              {/* Mobile */}
              <div className="sm:hidden w-full h-[300px] glass-card animate-pulse rounded-2xl shadow-xl" />

              {/* Desktop */}
              <div className="hidden sm:flex gap-4 h-[400px] w-full max-w-5xl mx-auto">
                {[1, 2, 3].map((_, index) => (
                  <div
                    key={index}
                    className="flex-1 glass-card animate-pulse rounded-2xl shadow-xl"
                  />
                ))}
              </div>
            </>
          )}

          {/* ===== Nav Bar & Date ===== */}
          <div className="flex items-center justify-between text-muted-foreground font-medium mb-6">
            {/* ===== Nav bar ===== */}
            <nav aria-label="Breadcrumb">
              <div className="flex items-center space-x-2.5 text-sm text-muted-foreground font-semibold border-2 border-border py-2 px-4 rounded-lg shadow-md w-fit">
                {/* Home */}
                <Link
                  to="/"
                  aria-label="Home"
                  className="hover:text-foreground"
                >
                  <Home size={18} />
                </Link>

                {/* <SlashIcon size={12} /> */}
                <ChevronRight size={16} className="text-primary" />

                {/* Blogs Page link */}
                <button
                  // to="/blogs"
                  onClick={handleBack}
                  className="hover:text-foreground relative overflow-hidden group focus:outline-none"
                >
                  <span className="block group-hover:-translate-y-full group-focus:-translate-y-full transition-transform duration-300">
                    Blogs
                  </span>

                  <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] group-focus:translate-y-[-100%] transition-transform duration-300">
                    Blogs
                  </span>
                </button>

                <ChevronRight
                  size={16}
                  className="hidden sm:flex text-primary"
                />

                {/* Blog Tags */}
                {currentBlogDetails.tags?.map((tag, i) => {
                  // Format tag once so both spans show the same text
                  const formattedTag =
                    tag.charAt(0).toUpperCase() + tag.slice(1);

                  return (
                    <div
                      key={i}
                      className="hidden sm:flex items-center space-x-2"
                    >
                      <Link
                        to={`/blogs?tags=${tag}`}
                        // to={`/blogs?tags=${formattedTag}`}
                        // className="pseudoButtonLeft after:!top-5 after:h-[1px]"
                        className="pseudoButtonLeft after:!bottom-[-2px] after:!h-[1px]"
                        // .after\:\!h-\[1px\]::after {
                        //     content: var(--tw-content);
                        //     height: 1px !important;
                        // }
                      >
                        {formattedTag}
                      </Link>

                      {/* Chevron between tags */}
                      {/* {i < currentBlogDetails.tags?.length - 1 && (
                        <ChevronRight
                          size={16}
                          className="hidden sm:flex text-primary"
                        />
                      )} */}
                    </div>
                  );
                })}
              </div>
            </nav>

            {/* ===== Date ===== */}
            <BlogTime
              createdAt={currentBlogDetails.created_at}
              updatedAt={currentBlogDetails.updated_at}
            />
          </div>

          {/* ===== Title ===== */}
          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-6 text-primary">
            {currentBlogDetails.title}
          </h1>

          {/* ===== Excerpt ===== */}
          <p className="text-lg text-muted-foreground font-semibold mb-12 border-l-4 border-primary pl-5 italic">
            {currentBlogDetails.excerpt}
          </p>

          {/* ===== Content ===== */}
          <div
            className="prose prose-sm sm:prose-base prose-a:text-indigo-600 prose-a:underline prose-a:underline-offset-4 hover:prose-a:text-indigo-700 prose-strong:text-amber-600 sm:text-justify xl:text-left max-w-none prose-li:text-gray-600 dark:prose-li:text-muted-foreground text-black dark:text-gray-300 leading-relaxed dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: currentBlogDetails?.content }}
          />

          {/* <article className="prose prose-neutral dark:prose-invert max-w-none text-left prose-p:text-base prose-p:leading-7 prose-headings:leading-tight prose-img:rounded-xl prose-img:mx-auto sm:prose-p:text-[17px] sm:prose-p:leading-8 lg:prose-lg lg:text-justify">
            {currentBlogDetails?.content}
          </article> */}

          {/* Sticky View All Related Blogs Button */}
          {/* {currentBlogDetails.tags?.length > 1 && (
              <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
                <Link
                >
                  View all related blogs
                </Link>
              </div>
            )} */}

          {/* ===== Tags ===== */}
          <div className="flex flex-wrap gap-3 mt-12">
            {currentBlogDetails.tags?.map((tag, i) => {
              const formattedTag = tag.charAt(0).toUpperCase() + tag.slice(1);
              const isSelected = selectedDetailTags.includes(tag.toLowerCase());

              return (
                <button
                  data-testid={`tag-${tag.toLowerCase()}`}
                  key={i}
                  onClick={() =>
                    setSelectedDetailTags((prev) =>
                      isSelected
                        ? prev.filter((t) => t !== tag.toLowerCase())
                        : [...prev, tag.toLowerCase()],
                    )
                  }
                  className={`relative group inline-flex items-center px-4 py-2 text-sm font-medium rounded-full transition-all duration-300
                    ${
                      isSelected
                        ? "bg-white/20 dark:bg-white/10 backdrop-blur-md border border-white/30 dark:border-white/20 text-gray-800 dark:text-gray-100 shadow-md relative overflow-hidden before:absolute before:inset-0 before:rounded-xl before:border before:border-transparent before:bg-gradient-to-r before:from-indigo-600 before:to-purple-600 before:opacity-40 hover:before:opacity-70"
                        : "text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/40 hover:bg-indigo-100 dark:hover:bg-indigo-800/60 shadow-sm"
                    }
                  `}
                >
                  {/* Gradient hover overlay */}
                  <span className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 opacity-10 group-hover:opacity-20 transition" />

                  <span className="relative z-10">{formattedTag}</span>
                </button>
              );
            })}
          </div>

          {/* Dynamic button for View all related blogs button */}
          {currentBlogDetails.tags?.length > 0 && (
            <Link
              to={
                selectedDetailTags.length > 0
                  ? `/blogs?tags=${selectedDetailTags.join(",")}`
                  : `/blogs?tags=${currentBlogDetails.tags
                      .map((t) => encodeURIComponent(t.toLowerCase()))
                      .join(",")}`
              }
              className="inline-flex items-center justify-center px-4 py-2 mt-4 text-xs sm:text-sm font-medium rounded-full bg-white/15 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10 text-gray-700 dark:text-gray-200 shadow-md hover:shadow-lg transition-all duration-300 ease-in-out relative overflow-hidden before:absolute before:inset-0 before:rounded-full before:border before:border-transparent before:bg-gradient-to-r before:from-indigo-500 before:via-purple-500 before:to-pink-500 before:opacity-30 hover:before:opacity-60 hover:scale-105 active:scale-95 focus:outline-none focus:ring-1 focus:ring-indigo-400"
            >
              {selectedDetailTags.length > 0
                ? `View blogs with ${
                    selectedDetailTags.length > 1 ? "these tags" : "this tag"
                  }`
                : "View all related blogs"}
            </Link>
          )}

          {/* ===== Divider ===== */}
          <div className="my-6 border-t border-border" />
          {/* <div className="mt-14 mb-6 border-t border-border" /> */}

          {/* ===== Social Share ===== */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-sm text-muted-foreground font-medium">
              Enjoyed this article? Share it with your network.
            </p>

            <div className="flex gap-3">
              <button className="p-3 rounded-full border border-border hover:bg-blue-600 hover:text-white transition">
                <Facebook size={18} />
              </button>

              <button className="p-3 rounded-full border border-border hover:bg-sky-500 hover:text-white transition">
                <Twitter size={18} />
              </button>

              <button className="p-3 rounded-full border border-border hover:bg-blue-700 hover:text-white transition">
                <Linkedin size={18} />
              </button>
            </div>
          </div>

          {/* ===== RELATED BLOGS ===== */}
          {relatedBlogs.length >= 1 && (
            <RelatedBlogs currentId={relatedBlogs.id} blogs={relatedBlogs} />
          )}
        </div>
      </section>
    </>
  );
};

export default BlogDetail;

/* ===== Blog Image =====
  {currentBlogDetails.images?.length > 0 ? (
    <div className="w-full max-w-5xl mt-5 mb-10 mx-auto">
      <div
        className={`sm:hidden h-[300px] w-full rounded-lg overflow-hidden ${!loadedImages[currentBlogDetails.id] ? " bg-primary animate-pulse" : ""}`}
      >
        {currentBlogDetails.images?.[0] && (
          <img
            src={`${currentBlogDetails.images[0].url}?f_auto&q_auto&w=800`}
            alt={currentBlogDetails.title || "Blog image"}
            className={`h-full w-full object-cover transition-opacity duration-500 ${
              loadedImages[currentBlogDetails.id]
                ? "opacity-100"
                : "opacity-0"
            }`}
            loading="lazy"
            onLoad={() =>
              setLoadedImages((prev) => ({
                ...prev,
                [currentBlogDetails.id]: true,
              }))
            }
          />
        )}
      </div>

      <div className="hidden sm:flex items-center gap-6 h-[400px] w-full">
        {currentBlogDetails.images.map((image, index) => (
          <div
            key={index}
            className="relative group flex-grow transition-all w-56 h-[400px] duration-500 hover:w-full"
          >
            <img
              src={`${image?.url}?f_auto&q_auto&w=800`}
              alt={`${currentBlogDetails.title} image ${index + 1}`}
              className="h-full w-full object-cover object-right rounded-lg shadow-md"
              loading="lazy"
            />

            <div
              className="absolute inset-0 bg-gradient-to-t
                  from-black/30 via-transparent to-transparent
                  opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </div>
        ))}
      </div>
    </div>
  ) : (
    <div
      className="glass-card w-full max-w-5xl mx-auto h-[300px] sm:h-[400px] animate-pulse shadow-lg rounded-lg"
    />

    <div
      className="glass-card relative overflow-hidden w-full max-w-5xl mx-auto h-[300px] sm:h-[400px] rounded-lg shadow-lg
"
    >
      <div className="absolute inset-0 animate-pulse bg-white/10" />
    </div>

  )}
*/

/* Blog Tags
  {currentBlogDetails.tags?.map((tag, i) => {
    // Format tag once so both spans show the same text
    const formattedTag =
      tag.charAt(0).toUpperCase() + tag.slice(1);

    return (
      <div
        key={i}
        className="hidden sm:flex items-center space-x-2"
      >
        <Link
          to={`/blogs?tags=${tag}`}
          //to={`/blogs?tags=${formattedTag}`}
          className="hover:text-foreground relative overflow-hidden group focus:outline-none"
        >
          First span
          <span className="block group-hover:-translate-y-full group-focus:-translate-y-full transition-transform duration-300">
            {formattedTag}
          </span>

          Second span
          <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] group-focus:translate-y-[-100%] transition-transform duration-300">
            {formattedTag}
          </span>
        </Link>

        Chevron between tags
        {i < currentBlogDetails.tags?.length - 1 && (
          <ChevronRight
            size={16}
            className="hidden sm:flex text-primary"
          />
        )}
      </div>
    );
  })}
*/

/* Dynamic button for View all related blogs button
  {currentBlogDetails.tags?.length > 0 && (
    <Link
      to={
        selectedDetailTags.length > 0
          ? `/blogs?tags=${selectedDetailTags.join(",")}`
          : `/blogs?tags=${currentBlogDetails.tags
              .map((t) => encodeURIComponent(t.toLowerCase()))
              .join(",")}`
      }
      className="inline-flex items-center justify-center px-4 py-2 mt-4
        text-sm sm:text-base font-semibold rounded-xl
        bg-white/20 dark:bg-white/10 backdrop-blur-md
        border border-transparent bg-clip-padding
        text-gray-800 dark:text-gray-100
        shadow-inner hover:shadow-xl
        transition-all duration-300 ease-in-out
        relative overflow-hidden
        before:absolute before:inset-0 before:rounded-xl
        before:border before:border-transparent
        before:bg-gradient-to-r before:from-indigo-500 before:via-purple-500 before:to-pink-500
        before:opacity-40 hover:before:opacity-70
        hover:scale-105 active:scale-95
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500
        hover:from-pink-500 hover:via-purple-500 hover:to-indigo-500"
    >
      {selectedDetailTags.length > 0
        ? `View blogs with ${
            selectedDetailTags.length > 1 ? "these tags" : "this tag"
          }`
        : "View all related blogs"}
    </Link>
  )}
*/

/* Without arrow right between tags
 {currentBlogDetails.tags?.map((tag, i) => (
    <Link
      key={i}
      to={`/tags/${tag}`}
      className="hover:text-foreground relative overflow-hidden h-6 group focus:outline-none capitalize"
    >
      -- First span: visible text
      <span className="block group-hover:-translate-y-full group-focus:-translate-y-full transition-transform duration-300">
        {tag}
      </span>

      -- Second span: slides in from below
      <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] group-focus:translate-y-[-100%] transition-transform duration-300">
        {tag}
      </span>
    </Link>
  ))}
*/

/* {relatedBlogs.map((item) => (
  <BlogCard key={item.id} blog={item} />
))}

<div className="flex flex-wrap gap-2 mt-4">
  {blog.tags.map(tag => (
    <span
      key={tag}
      className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary"
    >
      #{tag}
    </span>
  ))}
</div>



*/

/* Image
 <div className="flex items-center gap-6 h-[400px] w-full max-w-5xl mt-10 mx-auto">
    <div className="relative group flex-grow transition-all w-56 h-[400px] duration-500 hover:w-full">
        <img className="h-full w-full object-cover object-center"
            src="https://images.unsplash.com/photo-1543269865-0a740d43b90c?q=80&w=800&h=400&auto=format&fit=crop"
            alt="image" />

            <div
            className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <h1 className="text-3xl">Prompt engineers</h1>
            <p className="text-sm">Bridging the gap between human intent and machine understanding through expert prompt design.</p>

        </div>
    </div>
  </div>
*/

/* Blog Image
  <div className="relative mb-12">
    <img
      src="https://images.unsplash.com/photo-1507679799987-c73779587ccf"
      alt="Blog cover"
      className="w-full h-[420px] object-cover rounded-3xl shadow-lg"
    />

  Floating Share
  <div className="absolute bottom-6 right-6 flex gap-2 bg-background/90 backdrop-blur-md border border-border rounded-full px-4 py-2 shadow-md">
      <Share2 size={16} className="text-muted-foreground" />
      <span className="text-xs text-muted-foreground">
        Share this article
      </span>
    </div>
  </div>
*/

/* created_at && updated_at

  <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground font-medium mb-6">
    <span className="flex items-center gap-1">
      📅{" "}
      <span>
        {new Date(
          currentBlogDetails.created_at !==
          currentBlogDetails.updated_at
            ? currentBlogDetails.updated_at
            : currentBlogDetails.created_at
        ).toLocaleString("en-US", {
          month: "long", // Jun
          day: "numeric", // 14
          year: "numeric", // 2026
          hour: "numeric", // 10
          minute: "2-digit", // 30
          hour12: false, // AM/PM
        })}
      </span>
    </span>

    {currentBlogDetails.created_at !== currentBlogDetails.updated_at ? (
      <>
        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60" />
        <span className="text-sm font-medium text-orange-600">
          Edited By Deep Store Team
        </span>
      </>
    ) : (
      <>
        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60" />
        <span className="text-green-600 text-xs sm:text-sm font-medium">

          <span className="sm:hidden">Posted By Deep Store</span>

          <span className="hidden sm:inline">
            Posted By Deep Store Team
          </span>
        </span>
      </>
    )}

    {currentBlogDetails.created_at !==
      currentBlogDetails.updated_at && (
      <>
        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
        <span>Edited</span>
      </>
    )}

    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />

    <span className="text-primary font-medium">
      E-Commerce Insights
    </span>
  </div>
*/

/* const isEdited =
    currentBlogDetails.updated_at &&
    new Date(currentBlogDetails.updated_at) >
      new Date(currentBlogDetails.created_at);

 <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground font-medium mb-6">

  <span className="flex items-center gap-1">
    📅{" "}
    <span>
      {new Date(
        isEdited
          ? currentBlogDetails.updated_at
          : currentBlogDetails.created_at
      ).toLocaleString("en-US", {
        month: "long", // Jun
        day: "numeric", // 14
        year: "numeric", // 2026
        hour: "numeric", // 10
        minute: "2-digit", // 30
        hour12: false, // AM/PM
      })}
    </span>
  </span>

  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />

  <span className="text-primary font-medium">
    E-Commerce Insights
  </span>
</div>
*/
