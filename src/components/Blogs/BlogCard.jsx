import { CalendarClock, MoveRight } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const BlogCard = ({ blog }) => {
  const location = useLocation();

  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const threshold = 12;

  const handleMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;

    setTilt({ x: y * -threshold, y: x * threshold });
  };

  const [loadedImages, setLoadedImages] = useState(() => ({}));
  const [errorImages, setErrorImages] = useState(() => ({}));

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
      className="rounded-2xl shadow-2xl shadow-indigo-600/40 overflow-hidden transition-transform duration-200 ease-out bg-white max-w-sm"
    >
      {/* Single optimized image */}
      <div
        className={`w-full h-52 overflow-hidden ${!loadedImages[blog.id] ? "bg-[#3377FF]/20 animate-pulse" : ""}`}
      >
        {/* Main Image */}
        {!errorImages[blog.id] && blog.featured_image?.url && (
          <img
            // src={`${blog.featured_image.url}?f_auto&fm=webp&q=60&w=400&fit=fill`}
            src={blog.featured_image.url}
            loading="lazy"
            alt={blog.title}
            className={`w-full h-full object-cover transition-all duration-500 ease-in-out ${
              loadedImages[blog.id] ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() =>
              setLoadedImages((prev) => ({
                ...prev,
                [blog.id]: true,
              }))
            }
            onError={() =>
              setErrorImages((prev) => ({
                ...prev,
                [blog.id]: true,
              }))
            }
          />
        )}

        {/* Fallback image (ONLY if error or no URL) */}
        {(errorImages[blog.id] || !blog.featured_image?.url) && (
          <img
            src="/productNoImage.png"
            alt="No image available"
            className="w-full h-full object-cover transition-all duration-500 ease-in-out opacity-100"
            loading="lazy"
            onLoad={() =>
              setLoadedImages((prev) => ({
                ...prev,
                [blog.id]: true,
              }))
            }
          />
        )}
      </div>

      <div className="p-5">
        {/*  <p className="text-xs text-blue-600 mb-1 font-medium">
          {new Date(blog.created_at).toDateString()}
        </p> */}

        <div className="flex flex-wrap items-center gap-2 text-[#3377FF] font-medium mb-1">
          <p className="text-xs flex items-center gap-1">
            <CalendarClock className="w-3.5 h-3.5" />

            {new Date(
              blog?.created_at === blog?.updated_at
                ? blog.created_at
                : blog.updated_at,
            ).toLocaleString("en-US", {
              weekday: "short", // Mon
              month: "long", // Jun
              day: "numeric", // 14
              year: "numeric", // 2026
              hour: "numeric", // 10
              minute: "2-digit", // 30
              hour12: false, // AM/PM
            })}
          </p>

          {/* Edited Indicator */}
          {blog.created_at !== blog.updated_at && (
            <>
              <span className="w-1.5 h-1.5 rounded-full bg-[#3377FF]/80" />
              <span className="text-xs flex items-center">Edited</span>
            </>
          )}
        </div>

        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
          {blog.title}
        </h3>

        <p className="text-sm text-gray-700 leading-relaxed mb-4 line-clamp-2">
          {blog.excerpt}
        </p>

        <Link
          key={blog.id}
          to={`/blog/${blog.slug}`}
          state={{ from: location }}
          className="relative group inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-indigo-600 rounded-lg overflow-hidden shadow-sm hover:shadow-md"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-10 group-hover:opacity-20 transition" />

          <span className="relative z-10">Continue Reading</span>

          <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
            <MoveRight />
          </span>
        </Link>

        {/* <button class="free-offer-btn">Free Offer</button> */}
      </div>
    </div>
  );
};

export default BlogCard;

/* <button className="relative group inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-indigo-600 rounded-lg overflow-hidden shadow-sm hover:shadow-md">
      <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-10 group-hover:opacity-20 transition" />
      <span className="relative z-10">Continue Reading</span>
      <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
        <MoveRight />
      </span>
    </button>
*/

/* <button
      class="relative px-7 py-2.5 text-sm font-semibold text-white rounded-full
    bg-gradient-to-br from-violet-700 to-blue-600
    shadow-[0_6px_18px_rgba(37,99,235,0.35)]
    transition-all duration-200
    hover:-translate-y-[1px]
    hover:shadow-[0_10px_28px_rgba(37,99,235,0.5)]
    active:scale-95 overflow-hidden"
    >
      <span
        class="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent
      -translate-x-full hover:translate-x-full
      transition-transform duration-700"
      ></span>
      Free Offer
    </button>
*/

/*  <button
        class="relative px-6 py-2.5 text-[14.5px] font-semibold text-white rounded-full
      bg-gradient-to-br from-violet-600 to-blue-600
      border border-white/15
      shadow-[0_4px_14px_rgba(124,58,237,.35)]
      transition-all duration-200
      hover:-translate-y-[1px]
      hover:shadow-[0_8px_26px_rgba(124,58,237,.5)]
      active:scale-95 overflow-hidden"
      >
        <span
          class="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent
        -translate-x-full hover:translate-x-full transition-transform duration-700"
        ></span>
        Free Offer
      </button>
*/

/* <button
      class="relative px-9 py-3 text-base font-semibold text-white rounded-full
      bg-gradient-to-br from-violet-600/50 to-blue-600/50
      backdrop-blur-xl border border-white/20
      shadow-[0_0_18px_rgba(124,58,237,0.6),0_0_36px_rgba(37,99,235,0.5)]
      animate-[pulseGlow_2.2s_ease-in-out_infinite]
      transition-all duration-300
      hover:-translate-y-2 hover:scale-105
      hover:shadow-[0_0_30px_rgba(124,58,237,0.85),0_0_60px_rgba(37,99,235,0.75)]
      active:scale-95 overflow-hidden"
    >
      <span
        class="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent
        -translate-x-full hover:translate-x-full transition-transform duration-700"
      ></span>
      ✨ Free Offer
    </button>
*/

/* ===== SmartImage.jsx =====
import { useState } from "react";

const SmartImage = ({
  src,
  alt = "",
  className = "",
  wrapperClass = "",
  skeletonClass = "bg-primary/20",
  lazy = true,
}) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden ${wrapperClass}`}>
      Skeleton
      {!loaded && (
        <div
          className={`absolute inset-0 animate-pulse ${skeletonClass}`}
        />
      )}

      <img
        src={src}
        alt={alt}
        loading={lazy ? "lazy" : "eager"}
        className={`transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
};

export default SmartImage;

===== BlogCard.jsx =====
<SmartImage
  src={
    blog.featured_image?.url
      ? `${blog.featured_image.url}?f_auto&q_auto&w=800`
      : "productNoImage.png"
  }
  alt={blog.title}
  wrapperClass="w-full h-52"
  className="w-full h-full object-cover"
  skeletonClass="bg-indigo-500/10"
/>

===== BlogDetails.jsx ======
<SmartImage
  src={`${image.url}?f_auto&q_auto&w=800`}
  alt={`${currentBlogDetails.title} image ${index + 1}`}
  wrapperClass="h-[400px] rounded-lg"
  className="w-full h-full object-cover"
  skeletonClass="bg-primary/20"
/>


*/

/* ===== Blog Card Image =====
<img
  src={
    blog.featured_image?.url
      ? `${blog.featured_image.url}?f_auto&q_auto&w=800`
      : "productNoImage.png"
  }
  // src="https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?q=80&w=451&h=451&auto=format&fit=crop"
  alt={blog.title}
  className="w-full h-52 object-cover"
  loading="lazy"
/>

<div
  className="relative w-full h-52 overflow-hidden"
>
  {!loadedImages[blog.id] && (
    <div className="absolute inset-0 bg-[#3377FF] animate-pulse z-10" />
  )}

  <img
    src={
      blog.featured_image?.url
        ? `${blog.featured_image.url}?f_auto&q_auto&w=800`
        : "productNoImage.png"
    }
    alt={blog.title}
    className={`w-full h-full object-cover transition-all duration-500 ease-in-out ${
      loadedImages[blog.id] ? "opacity-100" : "opacity-0"
    }`}
    loading="lazy"
    onLoad={() =>
      setLoadedImages((prev) => ({
        ...prev,
        [blog.id]: true,
      }))
    }
  />
*/
