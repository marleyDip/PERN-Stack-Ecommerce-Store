import React, { useMemo } from "react";
import { Mail, Phone } from "lucide-react";
import {
  formatSocialUrl,
  normalizePlatform,
  SOCIAL_ICON_MAP,
} from "../../utils/social";

const SocialLinks = ({
  name = "",
  email,
  phone,
  socialLinks = [],
  variant = "card", // "card" | "minimal"
}) => {
  // Prevents click from propagating to parent card (which may have its own click handler)
  const stop = (e) => e.stopPropagation();

  // const stop = variant === "card" ? (e) => e.stopPropagation() : undefined;

  // const handleClick = (e) => {
  //   if (variant === "card") {
  //     e.stopPropagation();
  //   }
  // };

  // Base classes for wrapper and items based on variant
  const baseWrapper =
    variant === "card"
      ? "flex items-center justify-center gap-4 mt-6"
      : "flex space-x-4 text-xl text-indigo-600";

  // Base item classes (can be extended with variant-specific styles)
  const baseItem =
    variant === "card"
      ? "p-2.5 glass-card hover:glow-on-hover animate-smooth rounded-full group-hover:scale-105 active:scale-95 hover:-translate-y-0.5 transition-transform duration-200"
      : "hover:-translate-y-0.5 transition";

  // Filter out invalid links (missing URL or platform)
  const validLinks = useMemo(() => {
    return socialLinks.filter((sl) => sl?.url && sl?.platform);
  }, [socialLinks]);

  return (
    <div className={baseWrapper}>
      {/* Email */}
      {email && (
        <a
          href={`mailto:${email}?subject=${encodeURIComponent(
            `Professional Inquiry - ${name}`,
          )}`}
          onClick={stop}
          title={`Email ${name}`}
          aria-label={`Email ${name}`}
          className={baseItem}
        >
          <Mail size={20} />
        </a>
      )}

      {/* Phone */}
      {phone && (
        <a
          href={`tel:${phone}`}
          onClick={stop}
          title={`Call ${name}`}
          aria-label={`Call ${name}`}
          className={baseItem}
        >
          <Phone size={20} />
        </a>
      )}

      {/* Social Links */}
      {validLinks.map((social, index) => {
        const platform = normalizePlatform(social.platform);
        const Icon = SOCIAL_ICON_MAP[platform];

        if (!Icon) return null;

        return (
          <a
            key={`${platform}-${index}`}
            href={formatSocialUrl(platform, social.url)}
            onClick={stop}
            target="_blank"
            rel="noopener noreferrer"
            title={`${name} on ${platform}`}
            aria-label={`${name} on ${platform}`}
            className={baseItem}
          >
            <Icon size={20} />
          </a>
        );
      })}
    </div>
  );
};

export default React.memo(SocialLinks);

/*  <div className="flex items-center justify-center gap-4 mt-6">
        {member.email && (
        <a
            href={`mailto:${member.email}?subject=${encodeURIComponent(
            `Professional Inquiry - ${member.name}`,
            )}`}
            onClick={(e) => e.stopPropagation()} // prevents card navigation
            title={`Email ${member.name}`}
            aria-label={`Email ${member.name}`}
            className="p-2.5 glass-card hover:glow-on-hover animate-smooth rounded-full group-hover:scale-105 active:scale-95 hover:-translate-y-0.5 transition-transform duration-200"
        >
            <Mail size={20} />
        </a>
        )}

        {member.phone && (
        <a
            href={`tel:${member.phone}`}
            onClick={(e) => e.stopPropagation()} //prevents card navigation
            title={`Call ${member.name}`}
            aria-label={`Call ${member.name}`}
            className=""
        >
            <Phone size={20} />
        </a>
        )}

        {Array.isArray(member.social_links) &&
        member.social_links
            .filter((sl) => sl?.url && sl?.platform)
            .map((social, index) => {
            // From backend: social.platform === "github"
            // SOCIAL_ICON_MAP["github"] => const Icon = Github

            const Icon = SOCIAL_ICON_MAP[social.platform.toLowerCase()];
            if (!Icon) return null;

            return (
                <a
                key={`${social.platform}-${index}`}
                href={formatSocialUrl(social.platform, social.url)}
                onClick={(e) => e.stopPropagation()} // prevents card navigation
                target="_blank"
                rel="noopener noreferrer"
                title={`${member.name} on ${social.platform}`}
                aria-label={`${member.name} on ${social.platform}`}
                className=""
                >
                <Icon size={20} />
                </a>
            );
            })}
    </div>
*/
