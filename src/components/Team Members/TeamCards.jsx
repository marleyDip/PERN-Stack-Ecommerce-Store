import { useRef, useState } from "react";
import { useTheme } from "../../contexts/ThemeContext";

import SocialLinks from "./SocialLinks";
import ResumeButtons from "./Buttons";

const CARD_THEME = {
  dark: {
    wrapper:
      "relative rounded-xl p-px bg-gray-900 backdrop-blur-md overflow-hidden shadow-lg cursor-pointer",
    content:
      "relative z-10 bg-gray-900/75 p-6 h-full w-full rounded-[11px] flex flex-col items-center justify-center text-center",
    name: "text-2xl font-bold text-white mb-1",
    role: "text-sm font-semibold text-purple-500 mb-4 capitalize",
    bio: "text-sm font-medium text-slate-400 mb-4 px-4 line-clamp-2",
    glow: "from-blue-500 via-indigo-500 to-purple-300",
  },

  light: {
    wrapper:
      "relative rounded-xl p-0.5 bg-white backdrop-blur-md text-gray-800 overflow-hidden shadow-lg cursor-pointer",
    content:
      "relative z-10 bg-white p-6 h-full w-full rounded-[10px] flex flex-col items-center justify-center text-center",
    name: "text-2xl font-bold text-gray-800 mb-1",
    role: "text-sm font-semibold text-indigo-700 mb-4 capitalize",
    bio: "text-sm font-medium text-gray-500 mb-4 px-4 line-clamp-2",
    glow: "from-blue-400 via-indigo-500 to-purple-500",
  },
};

const TeamCards = ({ member }) => {
  const { theme } = useTheme();
  const style = CARD_THEME[theme] || CARD_THEME.light;

  const divRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = divRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className={style.wrapper}
    >
      {/* Glow */}
      <div
        className={`pointer-events-none blur-3xl rounded-full bg-gradient-to-r ${style.glow} size-60 absolute z-0 transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ top: position.y - 120, left: position.x - 120 }}
      />

      {/* Content */}
      <div className={style.content}>
        <img
          src={member.image?.url || "/avatar-holder.avif"}
          alt={member.name}
          className="w-36 h-36 rounded-full shadow-md my-4 object-cover"
        />

        <h2 className={style.name}>{member.name}</h2>

        <p className={style.role}>{member.role_name}</p>

        <p className={style.bio}>{member.short_bio}</p>

        <SocialLinks
          name={member.name}
          email={member.email}
          phone={member.phone}
          socialLinks={member.social_links}
          variant="minimal"
        />

        <ResumeButtons member={member} />
      </div>
    </div>
  );
};

export default TeamCards;
