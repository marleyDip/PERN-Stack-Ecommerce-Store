import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import ResumeButtons from "./Buttons";
import SocialLinks from "./SocialLinks";

const TeamCardDetails = ({ member }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [loadedImages, setLoadedImages] = useState(() => ({}));
  const [errorImages, setErrorImages] = useState(() => ({}));

  const handleClick = () => {
    // navigate(`/team-member/${member.slug}`);

    // navigate(`/team-member/${member.slug}${location.search}`);

    navigate(`/team-member/${member.slug}${location.search}`, {
      state: { from: location },
    });
  }; // /team-member/john-doe?page=2&skills=react

  return (
    <div
      onClick={handleClick}
      className={`glass-card glow-on-about mt-14 bg-secondary/40 backdrop-blur-md p-8 rounded-2xl border border-border text-center hover:translate-y-1 transition-transform duration-500 cursor-pointer ${!loadedImages[member.id] ? "bg-[#3377FF]/20 animate-pulse" : ""}`}
    >
      <div className="group">
        {/* Glowing circle behind image */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-10 w-40 h-40 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

        {/* ===== Glass image wrapper ===== */}
        <div className="glass-card-about glow-on-about2 animate-smooth w-36 h-36 mx-auto rounded-full overflow-hidden -mt-24 mb-5">
          {!errorImages[member.id] && member.image?.url && (
            <img
              src={member.image?.url}
              alt={member.name}
              className={`w-full h-full object-cover group-hover:scale-105 group-active:scale-95 transition-transform duration-500 ease-in-out ${
                loadedImages[member.id] ? "opacity-100" : "opacity-0"
              } `}
              onLoad={() =>
                setLoadedImages((prev) => ({
                  ...prev,
                  [member.id]: true,
                }))
              }
              onError={() =>
                setErrorImages((prev) => ({
                  ...prev,
                  [member.id]: true,
                }))
              }
            />
          )}

          {/* Fallback image (ONLY if error or no URL) */}
          {(errorImages[member.id] || !member.image?.url) && (
            <img
              src="/avatar-holder.avif"
              alt="No image available"
              className="w-full h-full object-cover object-center group-hover:scale-105 group-active:scale-95 transition-transform duration-500 ease-in-out opacity-100"
              loading="lazy"
              onLoad={() =>
                setLoadedImages((prev) => ({
                  ...prev,
                  [member.id]: true,
                }))
              }
            />
          )}
        </div>

        {/* ===== Name, Role, Bio ===== */}
        <h3 className="text-2xl font-bold mb-1">{member.name}</h3>

        <p className="inline-flex items-center gap-2 mb-4 px-2 py-1 rounded-full bg-violet-100/80 text-violet-700 text-xs font-medium capitalize backdrop-blur shadow-sm border border-violet-200">
          {member.role_name}
        </p>

        <p className="text-muted-foreground mb-4 text-center text-sm font-semibold line-clamp-2">
          {member.short_bio}
        </p>

        {/* ===== Social Icons ===== */}
        <SocialLinks
          name={member.name}
          email={member.email}
          phone={member.phone}
          socialLinks={member.social_links}
          variant="card"
        />
      </div>

      {/* ===== Download & Details Button ===== */}
      <ResumeButtons key={member.id} member={member} />
    </div>
  );
};

export default TeamCardDetails;
