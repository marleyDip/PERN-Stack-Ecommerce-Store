import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    badge: "Up to 50% off",
    title: "Premium Electronics",
    description: "Discover the latest headphones, smartwatches, and more",
    image: "/electronics.jpg",
    cta: "Shop Electronics",
    ctaSecondary: "See all deals",
    url: "/products?category=Electronics",
  },
  {
    id: 2,
    badge: "New arrivals",
    title: "Fashion Forward",
    description: "New arrivals in designer clothing and accessories",
    image: "/fashion.jpg",
    cta: "Explore Fashion",
    ctaSecondary: "Browse lookbook",
    url: "/products?category=Fashion",
  },
  {
    id: 3,
    badge: "Trending now",
    title: "Home & Garden",
    description: "Beautiful furniture and decor for every home",
    image: "/furniture.jpg",
    cta: "Shop Home",
    ctaSecondary: "Get inspired",
    url: "/products?category=Home & Garden",
  },
];

const INTERVAL = 8000;

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);
  const progressRef = useRef(null);
  const touchStartX = useRef(null);
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const goToSlide = useCallback(
    (index) => {
      if (animating || index === currentSlide) return;
      setAnimating(true);
      setCurrentSlide(index);
      setProgress(0);
      setTimeout(() => setAnimating(false), 500);
    },
    [animating, currentSlide],
  );

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  }, [currentSlide, goToSlide]);

  // Auto-advance + progress bar
  useEffect(() => {
    if (prefersReducedMotion) return;

    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      setProgress(Math.min((elapsed / INTERVAL) * 100, 100));
      if (elapsed < INTERVAL) {
        progressRef.current = requestAnimationFrame(tick);
      }
    };
    progressRef.current = requestAnimationFrame(tick);

    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setProgress(0);
    }, INTERVAL);

    return () => {
      clearInterval(intervalRef.current);
      cancelAnimationFrame(progressRef.current);
    };
  }, [currentSlide, prefersReducedMotion]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [nextSlide, prevSlide]);

  // Pause on hover
  const handleMouseEnter = () => {
    clearInterval(intervalRef.current);
    cancelAnimationFrame(progressRef.current);
  };
  const handleMouseLeave = () => {
    // Re-trigger by resetting currentSlide to same value to restart effect
    setProgress(0);
    setCurrentSlide((prev) => prev);
  };

  // Swipe support
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? nextSlide() : prevSlide();
    }
    touchStartX.current = null;
  };

  const slide = slides[currentSlide];

  return (
    <section
      className="relative h-[70vh] min-h-[420px] overflow-hidden rounded-2xl"
      aria-label="Featured promotions"
      aria-live="polite"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-700"
        style={{ backgroundImage: `url(${slide.image})` }}
        aria-hidden="true"
      />

      {/* Left-to-right gradient overlay for readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0.1) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Slide content — left aligned */}
      <div
        key={currentSlide}
        className="relative h-full flex items-center px-8 md:px-16"
        style={{
          animation: prefersReducedMotion
            ? "none"
            : "fadeSlideIn 0.5s ease forwards",
        }}
      >
        <div className="max-w-lg">
          {/* Badge */}
          <span
            className="inline-block text-xs font-medium px-3 py-1 rounded-full mb-4"
            style={{
              background: "rgba(255,255,255,0.15)",
              color: "#fff",
              border: "0.5px solid rgba(255,255,255,0.3)",
              backdropFilter: "blur(4px)",
            }}
          >
            {slide.badge}
          </span>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-3 leading-tight">
            {slide.title}
          </h1>

          {/* Description */}
          <p
            className="text-base md:text-lg mb-8"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            {slide.description}
          </p>

          {/* Dual CTAs */}
          <div className="flex flex-wrap gap-3">
            <Link
              to={slide.url}
              className="px-6 py-3 rounded-lg font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ background: "#fff", color: "#111" }}
            >
              {slide.cta}
            </Link>
            <Link
              to={slide.url}
              className="px-6 py-3 rounded-lg font-semibold text-sm transition-colors"
              style={{
                background: "transparent",
                color: "#fff",
                border: "0.5px solid rgba(255,255,255,0.5)",
              }}
            >
              {slide.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>

      {/* Arrow buttons */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center rounded-full transition-colors"
        style={{
          background: "rgba(255,255,255,0.1)",
          border: "0.5px solid rgba(255,255,255,0.25)",
          color: "#fff",
        }}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 items-center justify-center rounded-full transition-colors"
        style={{
          background: "rgba(255,255,255,0.1)",
          border: "0.5px solid rgba(255,255,255,0.25)",
          color: "#fff",
        }}
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Pill dots — bottom left */}
      <div className="absolute bottom-5 left-8 md:left-16 flex items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className="h-[3px] rounded-full transition-all duration-300"
            style={{
              width: index === currentSlide ? "24px" : "8px",
              background:
                index === currentSlide ? "#fff" : "rgba(255,255,255,0.35)",
            }}
          />
        ))}
      </div>

      {/* Slide counter — bottom right */}
      <div
        className="absolute bottom-4 right-6 text-xs font-medium"
        style={{ color: "rgba(255,255,255,0.6)" }}
        aria-hidden="true"
      >
        {currentSlide + 1} / {slides.length}
      </div>

      {/* Progress bar */}
      {!prefersReducedMotion && (
        <div
          className="absolute bottom-0 left-0 h-[3px] transition-none"
          style={{
            width: `${progress}%`,
            background: "rgba(255,255,255,0.85)",
          }}
          aria-hidden="true"
        />
      )}

      {/* Keyframe animation */}
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default HeroSlider;
