import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const useSEO = (seo) => {
  const location = useLocation();

  useEffect(() => {
    if (!seo) return;

    document.title = seo.title || "Deep Store";

    const setMeta = (name, content, property = false) => {
      let element;

      if (property) {
        element =
          document.querySelector(`meta[property="${name}"]`) ||
          document.createElement("meta");
        element.setAttribute("property", name);
      } else {
        element =
          document.querySelector(`meta[name="${name}"]`) ||
          document.createElement("meta");
        element.setAttribute("name", name);
      }

      element.setAttribute("content", content || "");
      document.head.appendChild(element);
    };

    // Description
    setMeta("description", seo.description);

    // Robots
    setMeta("robots", seo.noIndex ? "noindex, follow" : "index, follow");

    // Open Graph
    setMeta("og:title", seo.title, true);
    setMeta("og:description", seo.description, true);
    setMeta("og:url", window.location.origin + location.pathname, true);

    // Twitter
    setMeta("twitter:title", seo.title);
    setMeta("twitter:description", seo.description);
  }, [seo, location.pathname]);
};
