import {
  Facebook,
  Linkedin,
  Github,
  Twitter,
  Instagram,
  MessageCircle,
} from "lucide-react";

// Icon Map
export const SOCIAL_ICON_MAP = {
  facebook: Facebook,
  linkedin: Linkedin,
  github: Github,
  twitter: Twitter,
  instagram: Instagram,
  whatsapp: MessageCircle,
};

// Normalize platform (important for safety)
export const normalizePlatform = (platform = "") =>
  platform
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "") // remove spaces
    .replace(/[-_]/g, ""); // remove dashes/underscores

// Format URL
export const formatSocialUrl = (platform, url) => {
  const normalized = normalizePlatform(platform);

  if (!url) return "#";

  switch (normalized) {
    case "whatsapp": {
      const number = url.replace(/\D/g, "");
      return number ? `https://wa.me/${number}` : "#";
    }

    case "facebook":
    case "linkedin":
    case "github":
    case "twitter":
    case "instagram":
      return url.startsWith("http") ? url : `https://${url}`;

    default:
      return url;
  }
};

/* const formatSocialUrl = (platform, url) => {
    if (platform === "whatsapp") {
        const number = url.replace(/\D/g, "");
        return `https://wa.me/${number}`;
    }
    return url;
    };
*/
