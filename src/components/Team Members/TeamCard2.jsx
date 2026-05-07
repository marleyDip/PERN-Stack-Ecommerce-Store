import { useRef, useState } from "react";
import ResumeButtons from "./Buttons";
import SocialLinks from "./SocialLinks";

const TeamCard2 = ({ member }) => {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const divRef = useRef(null);

  const handleMouseMove = (e) => {
    const bounds = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      // className="relative w-full h-96"
      className="relative rounded-xl p-0.5 bg-white backdrop-blur-md text-gray-800 overflow-hidden shadow-lg cursor-pointer"
    >
      {/* Glow */}
      {visible && (
        <div
          className="pointer-events-none blur-xl bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 size-60 absolute z-0 transition-opacity duration-300"
          style={{ top: position.y - 120, left: position.x - 120 }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 bg-white p-6 h-full w-full rounded-[10px] flex flex-col items-center justify-center text-center">
        {/* Image */}
        <img
          src={member.image?.url || "/avatar-holder.avif"}
          alt={member.name}
          className="w-36 h-36 rounded-full shadow-md my-4 object-cover object-center"
        />

        {/* Name, Role, Bio */}
        <h2 className="text-2xl font-bold text-gray-800 mb-1">{member.name}</h2>

        <p className="text-sm font-semibold text-indigo-700 mb-4 capitalize">
          {member?.role_name}
        </p>

        <p className="text-sm font-medium text-gray-500 mb-4 px-4 line-clamp-2">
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

export default TeamCard2;
