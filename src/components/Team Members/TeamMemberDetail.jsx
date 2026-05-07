import { ChevronRight, Home, Mail, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { formatSocialUrl } from "../../utils/social";

export default function TeamMemberDetail({ member }) {
  const location = useLocation();

  // const backLink = location.state?.from || {
  //   pathname: "/team-members",
  // };

  // const formatSocialUrl = (platform, url) => {
  //   if (platform === "whatsapp") {
  //     const number = url.replace(/\D/g, "");
  //     return `https://wa.me/${number}`;
  //   }
  //   return url;
  // };

  return (
    <section className="min-h-screen py-20">
      {/* <div className="container max-w-6xl mx-auto px-4 py-8 sm:py-16 flex md:flex-col flex-col-reverse"> */}

      <div className="container max-w-6xl mx-auto px-4 py-8 md:py-16 flex flex-col">
        {/* ===== Nav bar (desktop top, mobile bottom) ===== */}
        <nav
          aria-label="Breadcrumb"
          className="order-2 md:order-1 mt-6 mb-0 md:mt-0 md:mb-6"
        >
          <div className="flex items-center space-x-2.5 text-sm text-muted-foreground font-semibold border-2 border-border py-2 px-4 rounded-lg shadow-lg md:shadow-md w-fit">
            <Link to="/" aria-label="Home" className="hover:text-foreground">
              <Home size={18} />
            </Link>

            <ChevronRight size={16} className="text-primary" />

            <Link
              // to="/team-members"
              // to={backLink}

              to={{
                pathname: "/team-members",
                search: location.search, // keep filters & page
              }}
              className="hover:text-foreground relative overflow-hidden group focus:outline-none"
            >
              <span className="block group-hover:-translate-y-full transition-transform duration-300">
                Team Members
              </span>

              <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] transition-transform duration-300">
                Team Members
              </span>
            </Link>

            <ChevronRight size={16} className="text-primary hidden sm:block" />

            <Link
              // to={`/team-members?roles=${encodeURIComponent(member.role_name)}`}
              to={{
                pathname: "/team-members",
                search: new URLSearchParams({
                  roles: member.role_name,
                  mode: "any",
                  page: 1,
                }).toString(),
              }}
              // Multiple roles
              // to={{
              //   pathname: "/team-members",
              //   search: `?roles=${[member.role_name]
              //     .map((r) => encodeURIComponent(r))
              //     .join(",")}`,
              // }}
              className="hover:text-foreground relative overflow-hidden group focus:outline-none hidden sm:inline-block"
            >
              <span className="block capitalize group-hover:-translate-y-full transition-transform duration-300">
                {member.role_name}
              </span>

              <span className="block capitalize absolute top-full left-0 group-hover:translate-y-[-100%] transition-transform duration-300">
                {member.role_name.charAt(0).toUpperCase() +
                  member.role_name.slice(1)}
              </span>
            </Link>
          </div>
        </nav>

        {/* ===== Resume & Information ===== */}
        <div className="order-1 md:order-2 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Left Side: Resume */}
          {/* <div className="order-2 md:order-1 flex flex-col items-center glass-card md:sticky md:top-24 p-4 md:p-6 rounded-xl shadow-lg w-full">
          <div className="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto"></div> */}

          <div className="order-2 md:order-1 flex flex-col items-center glass-card md:sticky md:top-24 p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold text-indigo-600 dark:text-teal-400 mb-4">
              Resume
            </h2>

            {member.resume?.url?.trim() ? (
              <>
                <img
                  src={member.resume.url}
                  alt={`${member.name} Resume`}
                  className="w-full max-w-md rounded-lg shadow-md border border-border object-cover"
                />

                <a
                  href={member.resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block px-6 py-2 rounded-lg bg-indigo-600 text-white font-semibold  hover:bg-indigo-700 transition focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 dark:focus:ring-offset-gray-950"
                >
                  View Full Resume
                </a>
              </>
            ) : (
              <>
                {/* Fallback skeleton with min height */}
                <div className="glass-card w-full min-h-[28rem] md:min-h-[36rem] max-w-md rounded-lg shadow-md border border-border animate-pulse flex items-center justify-center">
                  <span className="text-gray-400 dark:text-gray-500 font-medium">
                    No Resume Uploaded
                  </span>
                </div>

                {/* Disabled button with dark theme focus clarity */}
                <button
                  disabled
                  title="Resume not uploaded yet"
                  className="mt-4 inline-block px-6 py-2 rounded-lg bg-gray-300 text-gray-600 font-semibold hover:bg-gray-400 cursor-not-allowed"
                >
                  Resume Not Available
                </button>
              </>
            )}
          </div>

          {/* Right Side: Information */}
          <div className="order-1 md:order-2 space-y-6 md:sticky md:top-24">
            {/* Header */}
            <div className="flex items-center space-x-4">
              <img
                src={member.image?.url}
                alt={member.name}
                className="w-28 h-28 rounded-full shadow-md object-cover object-center"
              />

              <div>
                <h1 className="text-primary text-3xl font-bold mb-1">
                  {member.name}
                </h1>

                <p className="text-fuchsia-600 dark:text-fuchsia-400 font-semibold capitalize">
                  {member.role_name}
                  {/* {member.role.name} */}
                </p>

                <p className="text-muted-foreground text-sm font-medium">
                  {member.short_bio}
                </p>
              </div>
            </div>

            {/* Highlighted Long Bio */}
            <div className="relative bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-xl shadow-md border-l-4 border-indigo-500 dark:border-teal-400">
              <h3 className="text-xl font-bold text-indigo-600 dark:text-teal-400 mb-3">
                About
              </h3>

              <div
                className="prose prose-sm sm:prose-base prose-a:text-indigo-600 prose-a:underline prose-a:underline-offset-4 hover:prose-a:text-indigo-700 prose-strong:text-gray-700 sm:text-justify xl:text-left max-w-none prose-li:text-gray-600 dark:prose-li:text-gray-400 text-black dark:text-gray-300 font-medium leading-relaxed dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: member.long_bio }}
              />
            </div>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground font-medium">
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="flex items-center gap-2 hover:text-indigo-600 hover:dark:text-teal-400 transition"
                >
                  <Mail size={18} /> {member.email}
                </a>
              )}

              {member.phone && (
                <a
                  href={`tel:${member.phone}`}
                  className="flex items-center gap-2 hover:text-indigo-600 hover:dark:text-teal-400 transition"
                >
                  <Phone size={18} /> {member.phone}
                </a>
              )}
            </div>

            {/* Skills Section */}
            {Array.isArray(member.skills) && member.skills.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-indigo-600 dark:text-teal-400 mb-2">
                  Skills
                </h3>

                <div className="flex flex-wrap gap-2">
                  {member.skills?.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 capitalize rounded-full bg-gradient-to-r from-indigo-200 to-purple-200 text-indigo-700 dark:text-indigo-600 text-sm font-medium shadow-sm hover:shadow-indigo-400/50 hover:animate-pulse transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Social Links Section */}
            {Array.isArray(member.social_links) &&
              member.social_links.some((sl) => sl?.url && sl?.platform) && (
                <div>
                  <h3 className="text-lg font-bold text-indigo-600 dark:text-teal-400 mb-2">
                    Connect
                  </h3>

                  <div className="flex gap-4 flex-wrap">
                    {member.social_links?.map((social, idx) => (
                      <a
                        key={idx}
                        // href={social.url}
                        href={formatSocialUrl(social.platform, social.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative px-6 py-2 rounded-full text-sm font-semibold cursor-pointer overflow-hidden border duration-200 ease-in-out animate-pulseGlow transition-transform text-indigo-700 bg-gradient-to-br from-indigo-100 to-purple-100 backdrop-blur-sm border-indigo-200 shadow-[0_0_8px_rgba(124,58,237,0.25),0_0_16px_rgba(37,99,235,0.15)] dark:text-white dark:border-white/25 dark:bg-gradient-to-br dark:from-purple-600/45 dark:to-blue-600/45 dark:backdrop-blur-md dark:shadow-[0_0_18px_rgba(124,58,237,0.55),0_0_36px_rgba(37,99,235,0.45),inset_0_1px_0_rgba(255,255,255,0.25)] hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_0_12px_rgba(124,58,237,0.35),0_0_24px_rgba(37,99,235,0.25)] dark:hover:shadow-[0_0_28px_rgba(124,58,237,0.75),0_0_55px_rgba(37,99,235,0.65),inset_0_1px_0_rgba(255,255,255,0.35)]active:scale-95"
                      >
                        {social.platform}

                        {/* Shine sweep */}
                        <span className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/60 to-transparent -translate-x-[120%] hover:animate-shine" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* {member.long_bio && member.long_bio.trim() !== "" && (
    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg shadow-md border-l-4 border-indigo-500">
      <h3 className="text-lg font-bold text-indigo-600 dark:text-indigo-500 mb-2">
        About
      </h3>
      <p className="text-gray-700 leading-relaxed font-medium">
        {member.long_bio}
      </p>
    </div>
  )}
*/

/* <div className="flex flex-col items-center glass-card p-6 rounded-xl shadow-lg sticky top-24">
  <h2 className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mb-4">
    Resume
  </h2>

  {member.resume?.url?.trim() ? (
    <>
      <img
        src={member.resume.url}
        alt={`${member.name} Resume`}
        className="w-full max-w-md rounded-lg shadow-md border border-border object-cover"
      />
      <a
        href={member.resume.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block px-6 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 dark:focus:ring-offset-0 focus:outline-none transition"
      >
        View Full Resume
      </a>
    </>
  ) : (
    <>

      <div className="glass-card w-full min-h-[36rem] max-w-md rounded-lg shadow-md border border-border animate-pulse flex items-center justify-center">
        <span className="text-gray-400 dark:text-gray-500 font-medium">
          No Resume Uploaded
        </span>
      </div>

      <button
        disabled
        title="Resume not uploaded yet"
        className="mt-4 inline-block px-6 py-2 rounded-lg bg-gray-300 text-gray-600 font-semibold hover:bg-gray-400 cursor-not-allowed"
      >
        Resume Not Available
      </button>
    </>
  )}
</div>
*/

/* Tailwind doesn’t have a “reverse grid” utility, but you can achieve this by switching to flex on mobile and grid on larger screens:

<div className="
  flex flex-col-reverse md:grid md:grid-cols-2 gap-16 items-start
">
  {/* Left Side: Resume
  <div className="flex flex-col items-center sticky top-24">
    {/* Resume content
  </div>

  {/* Right Side: Information
  <div className="space-y-6 sticky top-24">
    {/* Info content
  </div>
</div>
*/

/*   Button
  <div>
    <h3 className="text-lg font-bold text-indigo-600 mb-2">
      Connect
    </h3>
    <div className="flex gap-4">
      {member.social_links?.map((social, idx) => (
        <a
          key={idx}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-indigo-600 transition"
        >
          {social.platform}
        </a>
        <a
          key={idx}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative px-8 py-3 text-white font-semibold text-base rounded-full border border-white/25 cursor-pointer overflow-hidden bg-gradient-to-br from-purple-600/45 to-blue-600/45 backdrop-blur-md shadow-[0_0_18px_rgba(124,58,237,0.55),0_0_36px_rgba(37,99,235,0.45),inset_0_1px_0_rgba(255,255,255,0.25)] transition-transform duration-200 ease-in-out animate-pulseGlow hover:-translate-y-0.5 hover:scale-[1.01] hover:shadow-[0_0_28px_rgba(124,58,237,0.75),0_0_55px_rgba(37,99,235,0.65),inset_0_1px_0_rgba(255,255,255,0.35)] active:scale-95"
        >
          {social.platform}
          <span
            className="absolute inset-0  bg-gradient-to-tr from-transparent via-white/45 to-transparent -translate-x-[120%] hover:animate-shine"
          />
        </a>
      ))}
    </div>
  </div>
*/

/* Right now you’re rendering the breadcrumb <nav> in both columns, so it always shows twice. What you actually want is:
  - Only one nav visible, depending on which sticky column is active (left or right).
  - When the left column is sticky → nav appears under left.
  - When the right column is sticky → nav appears under right.

How to Implement Conditional Sticky Nav
You can achieve this by tracking which column is currently “stuck” using an IntersectionObserver or scroll position logic, then conditionally render the nav in that column.

import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Home, ChevronRight } from "lucide-react";

export default function TeamMemberPage({ member }) {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const [activeSide, setActiveSide] = useState("left"); // default

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveSide(entry.target.dataset.side);
        }
      },
      { threshold: 0.5 }
    );

    if (leftRef.current) {
      observer.observe(leftRef.current);
    }
    if (rightRef.current) {
      observer.observe(rightRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const BreadcrumbNav = (
    <nav aria-label="Breadcrumb" className="flex justify-end mt-6">
      <div className="flex items-center space-x-2.5 text-sm font-semibold border-2 border-border py-2 px-4 rounded-lg shadow-md">
        <Link to="/" aria-label="Home" className="hover:text-foreground">
          <Home size={18} />
        </Link>
        <ChevronRight size={16} className="text-primary" />
        <Link
          to="/team-members"
          className="hover:text-foreground relative overflow-hidden group focus:outline-none"
        >
          <span className="block group-hover:-translate-y-full transition-transform duration-300">
            Team Members
          </span>
          <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] transition-transform duration-300">
            Team Members
          </span>
        </Link>
      </div>
    </nav>
  );

  return (
    <section className="min-h-screen py-20">
      <div className="container max-w-6xl mx-auto px-4 py-8 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          = Left Side =
          <div ref={leftRef} data-side="left" className="flex flex-col sticky top-24">
            = Resume content =
            {activeSide === "left" && BreadcrumbNav}
          </div>

          = Right Side =
          <div ref={rightRef} data-side="right" className="space-y-6 sticky top-24">
            = Info content =
            {activeSide === "right" && BreadcrumbNav}
          </div>
        </div>
      </div>
    </section>
  );
}
*/
