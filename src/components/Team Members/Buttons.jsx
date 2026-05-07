import { DownloadCloud, FileText } from "lucide-react";

import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import getDownloadUrl from "../../utils/DownloadUrl";

export default function ResumeButtons({ member }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [ripplesView, setRipplesView] = useState([]);
  const [ripplesDownload, setRipplesDownload] = useState([]);

  const createRipple = (e, gradientColor, setRipples) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const newRipple = { x, y, size, id: Date.now(), gradientColor };
    setRipples((prev) => [...prev, newRipple]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 800);
  };

  // ==============
  // Details Button
  // ==============
  const timeoutRef = useRef(null);

  const handleClickDetails = (e) => {
    e.stopPropagation();

    createRipple(
      e,
      "linear-gradient(to right, #10b981, #14b8a6)",
      setRipplesDownload,
    );

    // clear any existing timeout before setting a new one
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      // navigate(`/team-member/${member.slug}`);

      // navigate(`/team-member/${member.slug}`, {
      //   state: { from: location },
      // });

      navigate(`/team-member/${member.slug}${location.search}`, {
        state: { from: location },
      });

      timeoutRef.current = null; // reset after navigation
    }, 500);
  };

  // cleanup when component unmounts
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="flex justify-center gap-6 mt-6">
      {/* Download Resume Button */}
      {member.resume?.url && (
        <a
          href={getDownloadUrl(member.resume?.url, `${member.slug}-resume`)}
          onClick={(e) => {
            e.stopPropagation();

            createRipple(
              e,
              "linear-gradient(to right, #6366f1, #a855f7)",
              setRipplesView,
            );
          }}
          className="group relative px-6 py-3 rounded-xl bg-white/20 backdrop-blur-md border border-transparent text-gray-800 font-semibold overflow-hidden shadow-md transition-all duration-300 before:absolute before:inset-0 before:rounded-xl before:p-[2px] before:bg-gradient-to-r before:from-indigo-500 before:via-purple-500 before:to-pink-500 before:bg-[length:200%_200%] before:animate-[gradient-move_3s_linear_infinite,glow-pulse_2.5s_ease-in-out_infinite] before:-z-10"
        >
          <span className="relative flex items-center z-10 transition-colors duration-500 group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
            <DownloadCloud size={20} className="mr-2" />
            Resume
          </span>

          {/* Background fill */}
          <span className="absolute inset-0 bg-gradient-to-t from-indigo-500 to-purple-500 transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 rounded-xl" />

          {/* Ripple elements */}
          {ripplesView.map((r) => (
            <span
              key={r.id}
              className="ripple-effect"
              style={{
                width: r.size,
                height: r.size,
                left: r.x,
                top: r.y,
                background: r.gradientColor,
                mixBlendMode: "screen",
              }}
            />
          ))}
        </a>
      )}

      {/* View Details Button */}
      <button
        /* onClick={(e) => {
          createRipple(
            e,
            "linear-gradient(to right, #10b981, #14b8a6)",
            setRipplesDownload,
          );
          // delay navigation until ripple animation plays
          setTimeout(() => {
            navigate(`/team-member/${member.slug}`);
          }, 400); // shorter delay feels snappier
        }} */
        onClick={handleClickDetails}
        className="group relative px-6 py-3 rounded-xl bg-white/20 backdrop-blur-md border border-transparent text-gray-800 font-semibold overflow-hidden shadow-md transition-all duration-300 before:absolute before:inset-0 before:rounded-xl before:p-[2px] before:bg-gradient-to-r before:from-green-400 before:via-teal-400 before:to-cyan-500 before:bg-[length:200%_200%] before:animate-[gradient-move_3s_linear_infinite,glow-pulse_2.5s_ease-in-out_infinite] before:-z-10"
      >
        <span className="relative z-10 flex items-center transition-colors duration-500 group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
          <FileText size={20} className="mr-2" />
          Details
        </span>

        {/* Background fill */}
        <span className="absolute inset-0 bg-gradient-to-t from-green-400 to-teal-500 transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 rounded-xl" />

        {/* Ripple elements */}
        {ripplesDownload.map((r) => (
          <span
            key={r.id}
            className="ripple-effect"
            style={{
              width: r.size,
              height: r.size,
              left: r.x,
              top: r.y,
              background: r.gradientColor,
              mixBlendMode: "screen",
            }}
          />
        ))}
      </button>
    </div>
  );
}

/* import { useState } from "react";

export default function ResumeButtons({ member }) {
  const [ripples, setRipples] = useState([]);

  const createRipple = (e, color) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const newRipple = { x, y, size, id: Date.now(), color };
    setRipples((prev) => [...prev, newRipple]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 800);
  };

  return (
    <div className="flex gap-6 justify-center mt-8">
      <button
        onClick={(e) => {
          (createRipple(e, "rgba(99,102,241,0.6)"), e.stopPropagation());
        }} // indigo ripple
        className="group relative px-6 py-3 rounded-xl bg-white/20 backdrop-blur-md border border-transparent text-gray-800 font-semibold overflow-hidden shadow-md transition-all duration-300 before:absolute before:inset-0 before:rounded-xl before:p-[2px] before:bg-gradient-to-r before:from-indigo-500 before:via-purple before:to-pink-500 before:bg-[length:200%_200%] before:animate-[gradient-move_3s_linear_infinite,glow-pulse_2.5s_ease-in-out_infinite] before:-z-10"
      >
        <span className="relative z-10 transition-colors duration-500 group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
          📄 View Resume
        </span>

        <span className="absolute inset-0 bg-gradient-to-t from-indigo-500 to-purple-500 transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 rounded-xl" />

        {ripples.map((r) => (
          <span
            key={r.id}
            className="ripple-effect"
            style={{
              width: r.size,
              height: r.size,
              left: r.x,
              top: r.y,
              background: r.color,
            }}
          />
        ))}
      </button>

      <button
        onClick={(e) => createRipple(e, "rgba(16,185,129,0.6)")} // teal ripple
        className="group relative px-6 py-3 rounded-xl bg-white/20 backdrop-blur-md border border-transparent text-gray-800 font-semibold overflow-hidden shadow-md transition-all duration-300 before:absolute before:inset-0 before:rounded-xl before:p-[2px] before:bg-gradient-to-r before:from-green-400 before:via-tea before:to-cyan-500 before:bg-[length:200%_200%] before:animate-[gradient-move_3s_linear_infinite,glow-pulse_2.5s_ease-in-out_infinite] before:-z-10"
      >
        <span className="relative z-10 transition-colors duration-500 group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
          ⬇️ Download Resume
        </span>

        <span className="absolute inset-0 bg-gradient-to-t from-green-400 to-teal-500 transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 rounded-xl" />

        {ripples.map((r) => (
          <span
            key={r.id}
            className="ripple-effect"
            style={{
              width: r.size,
              height: r.size,
              left: r.x,
              top: r.y,
              background: r.color,
            }}
          />
        ))}
      </button>
    </div>
  );
}
 */

/* export default function ResumeButtons({ member }) {
  const [ripples, setRipples] = useState([]);

  const createRipple = (e, id) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const newRipple = { x, y, size, id: Date.now() };
    setRipples((prev) => [...prev, newRipple]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 800);
  };

  return (
    <div className="flex gap-6 justify-center mt-8">
      <button
        onClick={(e) => {
          (createRipple(e, "view"), e.stopPropagation());
        }}
        className="group relative px-6 py-3 rounded-xl bg-white/20 backdrop-blur-md border border-transparent text-gray-800 font-semibold overflow-hidden shadow-md transition-all duration-300 before:absolute before:inset-0 before:rounded-xl before:p-[2px] before:bg-gradient-to-r before:from-indigo-500 before:via-purple before:to-pink-500 before:bg-[length:200%_200%] before:animate-[gradient-move_3s_linear_infinite,glow-pulse_2.5s_ease-in-out_infinite] before:-z-10"
      >
        <span className="relative z-10 transition-colors duration-500 group-hover:text-white  group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
          📄 View Resume
        </span>

        <span className="absolute inset-0 bg-gradient-to-t from-indigo-500 to-purple-500 transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 rounded-xl" />

        {ripples.map((r) => (
          <span
            key={r.id}
            className="ripple-effect"
            style={{
              width: r.size,
              height: r.size,
              left: r.x,
              top: r.y,
            }}
          />
        ))}
      </button>

      <button
        onClick={(e) => createRipple(e, "download")}
        className="group relative px-6 py-3 rounded-xl bg-white/20 backdrop-blur-md border border-transparent text-gray-800 font-semibold overflow-hidden shadow-md transition-all duration-300 before:absolute before:inset-0 before:rounded-xl before:p-[2px] before:bg-gradient-to-r before:from-green-400 before:via-tea before:to-cyan-500 before:bg-[length:200%_200%] before:animate-[gradient-move_3s_linear_infinite,glow-pulse_2.5s_ease-in-out_infinite] before:-z-10"
      >
        <span className="relative z-10 transition-colors duration-500 group-hover:text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
          ⬇️ Download Resume
        </span>

        <span className="absolute inset-0 bg-gradient-to-t from-green-400 to-teal-500 transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0 rounded-xl" />

        {ripples.map((r) => (
          <span
            key={r.id}
            className="ripple-effect"
            style={{
              width: r.size,
              height: r.size,
              left: r.x,
              top: r.y,
            }}
          />
        ))}
      </button>
    </div>
  );
} */
