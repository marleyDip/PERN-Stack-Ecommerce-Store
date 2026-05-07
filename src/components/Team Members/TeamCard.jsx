import { useRef, useState } from "react";
import ResumeButtons from "./Buttons";
import SocialLinks from "./SocialLinks";

const TeamCard = ({ member }) => {
  // console.log("The Child Component", member);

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
      className="relative rounded-xl p-px bg-gray-900 backdrop-blur-md overflow-hidden shadow-lg cursor-pointer"
    >
      {/* Glow */}
      <div
        className={`pointer-events-none blur-3xl rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-300 size-60 absolute z-0 transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ top: position.y - 120, left: position.x - 120 }}
      />

      {/* Content */}
      <div className="relative z-10 bg-gray-900/75 p-6 h-full w-full rounded-[11px] flex flex-col items-center justify-center text-center">
        {/* Image */}
        <img
          src={member.image?.url || "/avatar-holder.avif"}
          alt={member.name}
          className="w-36 h-36 rounded-full shadow-md my-4 object-cover object-center"
        />

        {/* Name, Role, Bio */}
        <h2 className="text-2xl font-bold text-white mb-1">{member.name}</h2>

        <p className="text-sm font-semibold text-purple-500 mb-4 capitalize">
          {member?.role_name}
        </p>

        <p className="text-sm font-medium text-slate-400 mb-4 px-4 line-clamp-2">
          {member?.short_bio}
        </p>

        {/* Social Icons */}
        <SocialLinks
          name={member.name}
          email={member.email}
          phone={member.phone}
          socialLinks={member.social_links}
          variant="minimal"
        />

        {/* Download & Details Button */}
        <ResumeButtons key={member.id} member={member} />
      </div>
    </div>
  );
};

export default TeamCard;
