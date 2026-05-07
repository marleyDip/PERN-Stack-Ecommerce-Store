import { Loader, OctagonAlert } from "lucide-react";
import Lottie from "lottie-react";
import loadingAnimation from "../assets/Loading.json";

import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { axiosInstance } from "../lib/axios";
import { useLocation, useNavigate } from "react-router-dom";

import TeamCardDetails from "../components/Team Members/TeamCardDetails";
import TeamCards from "../components/Team Members/TeamCards";
import Pagination from "../components/common/Pagination";
import MobileSelect from "../components/common/MobileSelect";
import { buildSEO } from "../utils/seo";
import AppHelmet from "../components/AppHelmet";

const TeamMembers = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const teamGridRef = useRef(null);
  const isFirstRender = useRef(true);

  // ==================
  // URL PARAMS (CLEAN)
  // ==================
  const searchParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search],
  );

  const initialState = useMemo(
    () => ({
      skills: searchParams.get("skills")?.split(",") || [],
      exclude: searchParams.get("exclude")?.split(",") || [],
      roles: searchParams.get("roles")?.split(",") || [],
      mode: searchParams.get("mode") || "any",
      page: parseInt(searchParams.get("page") || "1", 10),
    }),
    [searchParams],
  );

  // =====
  // STATE
  // =====
  const [team, setTeam] = useState([]);
  const [teamSkill, setTeamSkill] = useState([]);
  const [teamRole, setTeamRole] = useState([]);

  const [selectedSkills, setSelectedSkills] = useState(initialState.skills);
  const [excludeSkills, setExcludeSkills] = useState(initialState.exclude);
  const [selectedRoles, setSelectedRoles] = useState(initialState.roles);
  const [matchMode, setMatchMode] = useState(initialState.mode);
  const [currentPage, setCurrentPage] = useState(initialState.page);

  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  // ======================================
  // FETCH TEAM MEMBERS (CLEAN & OPTIMIZED)
  // ======================================
  useEffect(() => {
    const fetchTeamMembers = async () => {
      setLoading(true);

      try {
        // let url = `/team/getAllTeamMember?page=${currentPage}`;

        // if (selectedSkills.length)
        //   url += `&skills=${selectedSkills.join(",")}&mode=${matchMode}`;

        // if (excludeSkills.length) url += `&exclude=${excludeSkills.join(",")}`;

        // if (selectedRoles.length) url += `&roles=${selectedRoles.join(",")}`;

        // const { data } = await axiosInstance.get(url);

        // Axios handles encoding automatically, No bugs, Cleaner code

        const { data } = await axiosInstance.get("/team/getAllTeamMember", {
          params: {
            page: currentPage,
            skills: selectedSkills.length
              ? selectedSkills.join(",")
              : undefined,
            exclude: excludeSkills.length ? excludeSkills.join(",") : undefined,
            roles: selectedRoles.length ? selectedRoles.join(",") : undefined,
            mode: matchMode,
          },
        });

        setTeam(data.teamMembers || []);
        setTeamSkill(data.skills || []);
        setTeamRole(data.roles || []);
        setTotalPages(data.totalPages || 1);
      } catch (err) {
        console.error("Error fetching Team Members:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, [currentPage, selectedSkills, excludeSkills, selectedRoles, matchMode]);

  // =================
  //  URL SYNC (CLEAN)
  // =================
  useEffect(() => {
    const params = new URLSearchParams();

    if (selectedSkills.length) params.set("skills", selectedSkills.join(","));

    if (excludeSkills.length) params.set("exclude", excludeSkills.join(","));

    if (selectedRoles.length) params.set("roles", selectedRoles.join(","));

    if (matchMode) params.set("mode", matchMode);
    if (currentPage) params.set("page", currentPage);

    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  }, [
    selectedSkills,
    excludeSkills,
    selectedRoles,
    matchMode,
    currentPage,
    navigate,
    location.pathname,
  ]);

  // ==================
  // SCROLL (OPTIMIZED)
  // ==================
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    teamGridRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [currentPage, selectedSkills, excludeSkills, selectedRoles, matchMode]);

  // =================
  // HANDLERS (STABLE)
  // =================
  const toggleSkill = useCallback((skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill],
    );
    setCurrentPage(1);
  }, []);

  const toggleExclude = useCallback((skill) => {
    setExcludeSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill],
    );
    setCurrentPage(1);
  }, []);

  const toggleRole = useCallback((role) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role],
    );
    setCurrentPage(1);
  }, []);

  // =======
  // Loading
  // =======
  if (loading) {
    return (
      <div className="flex items-center justify-center space-x-2 h-screen">
        <Loader className="size-10 animate-spin" />
        <p className="text-muted-foreground text-base sm:text-lg font-bold text-center">
          Meet the team in a moment…
        </p>
      </div>
    );
  }

  // ===
  // SEO
  // ===
  const seo = buildSEO({
    type: "team",
    skills: selectedSkills.join(","),
    excludeSkills: excludeSkills.join(","),
    roles: selectedRoles.join(","),
    page: currentPage,
  });

  const isFilteredPage = currentPage > 1;

  return (
    <>
      {/* ===== SEO Meta Tags ===== */}
      <AppHelmet
        key={location.pathname + location.search}
        {...seo}
        noIndex={isFilteredPage}
      />

      {/* ===== Team Section ===== */}
      <section className="min-h-screen bg-background py-20">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-16">
          {/* ===== Header ===== */}
          <div className="text-center mb-12 md:mb-16 lg:mb-20">
            <div className="flex flex-col items-center justify-center text-center mb-6">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2">
                Meet Our Team
              </h1>

              <div className="h-[3px] w-32 md:w-40 lg:w-48 bg-gradient-to-l from-transparent to-primary" />
            </div>

            <h2 className="text-xl md:text-2xl lg:text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-pink-500 to-yellow-500 text-transparent bg-clip-text">
              Experienced Designers, Engineers, and Strategic Thinkers
            </h2>

            <p className="max-w-3xl text-sm md:text-base lg:text-lg mx-auto font-medium text-muted-foreground">
              A group of{" "}
              <span className="bg-gradient-to-r from-purple-600 to-blue-500 dark:from-teal-300 dark:to-indigo-400 bg-clip-text text-transparent">
                passionate builders, designers, and problem-solvers
              </span>{" "}
              dedicated to crafting meaningful digital experiences.
            </p>
          </div>

          {/* ===== Team Cards ===== */}
          {team.length !== 0 && !loading ? (
            <>
              {/* Made By Myself */}
              <div
                ref={teamGridRef}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12 scroll-mt-24"
              >
                {team.map((member) => (
                  <TeamCardDetails key={member.id} member={member} />
                ))}
              </div>

              {/* Available for Team Card */}
              <div
                // ref={teamGridRef}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12"
              >
                {team.map((member) => (
                  <TeamCards key={member.id} member={member} />
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center col-span-full mb-40">
              <Lottie
                animationData={loadingAnimation}
                loop
                className="w-64 h-64 sm:w-80 sm:h-80"
              />

              <p className="text-muted-foreground text-base sm:text-lg font-bold text-center">
                No team members found!
              </p>
            </div>
          )}

          {/* ===== skill Filter Bar ===== */}
          {/* {team.map((member) => member.skills?.length > 0) ? ( */}
          {teamSkill.length > 0 && (
            <>
              {/* ===== Small to large screens (dropdowns) ===== */}
              <div className="xl:hidden mb-6 gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {/* Match Mode */}
                  <MobileSelect
                    options={["any", "all"]}
                    selected={[matchMode]}
                    onChange={(val) => setMatchMode(val[0])}
                    placeholder="Match Mode"
                  />

                  {/* Included Tags */}
                  <MobileSelect
                    options={teamSkill}
                    selected={selectedSkills}
                    onChange={setSelectedSkills}
                    multiple
                    placeholder="Select Skills"
                  />

                  {/* Excluded Tags */}
                  <MobileSelect
                    options={teamSkill}
                    selected={excludeSkills}
                    onChange={setExcludeSkills}
                    multiple
                    placeholder="Exclude Skills"
                  />

                  {/* Included Roles */}
                  <MobileSelect
                    options={teamRole}
                    selected={selectedRoles}
                    onChange={setSelectedRoles}
                    multiple
                    placeholder="Select Roles"
                  />
                </div>

                {/* Clear Button */}
                <div className="flex flex-wrap mt-2 gap-2">
                  {selectedSkills.length > 0 && (
                    <button
                      onClick={() => {
                        setSelectedSkills([]);
                      }}
                      className="clearButtonMobile bg-green-200 text-green-800 border-green-300 hover:bg-green-300"
                    >
                      Clear Included
                    </button>
                  )}

                  {excludeSkills.length > 0 && (
                    <button
                      onClick={() => {
                        setExcludeSkills([]);
                      }}
                      className="clearButtonMobile bg-amber-200 text-amber-800 border-amber-300 hover:bg-amber-300"
                    >
                      Clear Excluded
                    </button>
                  )}

                  {selectedRoles.length > 0 && (
                    <button
                      onClick={() => {
                        setSelectedRoles([]);
                      }}
                      className="clearButtonMobile bg-lime-200 text-lime-800 border-lime-300 hover:bg-lime-300"
                    >
                      Clear Excluded
                    </button>
                  )}
                </div>
              </div>

              {/* ===== Extra large screens (inline buttons) ===== */}
              <div className="space-y-6 mb-8 hidden xl:block">
                {/* Tag Selection */}
                <div className="flex flex-wrap gap-2">
                  {/* Filter Tooltip */}
                  <div className="flex items-center gap-2 relative group">
                    {/* Info icon */}
                    <div className="tooltipInfoButton bg-neutral-900/90 dark:bg-neutral-100/90 hover:opacity-80">
                      <OctagonAlert className="w-8 h-8 text-white dark:text-black" />
                    </div>

                    {/* Tooltip */}
                    <div className="tooltipButton">
                      <p className="font-semibold">Filter Conditions</p>

                      <div className="bg-white/10 rounded-md p-2 font-medium">
                        <span className="font-bold">Skills:</span> Team members
                        must contain selected skills.
                      </div>

                      <div className="bg-white/10 rounded-md p-2 font-medium">
                        <span className="font-bold">Roles:</span> Team members
                        must contain selected roles.
                      </div>

                      <div className="bg-white/10 rounded-md p-2 font-medium">
                        <span className="font-bold">Match ANY:</span> Team
                        member can have at least one selected skill.
                      </div>

                      <div className="bg-white/10 rounded-md p-2 font-medium">
                        <span className="font-bold">Match ALL:</span> Team
                        member must contain all selected skills.
                      </div>

                      <div className="bg-white/10 rounded-md p-2 font-medium">
                        <span className="font-bold">Exclude:</span> Team members
                        must NOT contain excluded skills.
                      </div>
                    </div>
                  </div>

                  {/* All Button */}
                  <button
                    onClick={() => {
                      setSelectedSkills([]);
                      setCurrentPage(1);
                    }}
                    className={`baseButton rounded-lg
                    ${selectedSkills.length === 0 ? "normalButton" : "hoverButton"}
                  `}
                  >
                    All
                  </button>

                  {/* Skills */}
                  {/* {team.map((member) => member.skills?.map((skill, index) => ))} */}
                  {teamSkill.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`baseButton rounded-full capitalize
                      ${
                        selectedSkills.includes(skill)
                          ? "normalButton border-indigo-500"
                          : "border-gray-300 text-gray-700 hover:border-indigo-400 hover:shadow-md hover:text-indigo-600"
                      }
                    `}
                    >
                      {skill}
                    </button>
                  ))}
                </div>

                {/* Match Mode Toggle */}
                <div className="flex flex-wrap gap-3">
                  {/* Match Mode - any */}
                  <button
                    onClick={() => setMatchMode("any")}
                    className={`baseButton rounded-lg
                    ${matchMode === "any" ? "normalButton" : "hoverButton"}
                  `}
                  >
                    Match ANY
                  </button>

                  {/* Match Mode - all */}
                  <button
                    onClick={() => setMatchMode("all")}
                    className={`baseButton rounded-lg
                    ${matchMode === "all" ? "normalButton" : "hoverButton"}
                  `}
                  >
                    Match ALL
                  </button>

                  {/* Roles */}
                  {teamRole.map((role) => (
                    <button
                      key={role}
                      onClick={() => toggleRole(role)}
                      className={`baseButton rounded-lg capitalize
                      ${
                        selectedRoles.includes(role)
                          ? "bg-lime-600 text-white shadow-lg shadow-lime-500/40 border-lime-500"
                          : "border-gray-300 text-gray-700 hover:border-lime-400 hover:shadow-md hover:text-lime-600"
                      }
                    `}
                    >
                      {role}
                    </button>
                  ))}

                  {/* Cleat Button */}
                  {selectedRoles.length > 1 && (
                    <button
                      onClick={() => {
                        setSelectedRoles([]);
                        setCurrentPage(1);
                      }}
                      className="clearButton"
                    >
                      {selectedRoles.length > 1 ? "Clear All" : "Clear"}
                    </button>
                  )}
                </div>

                {/* Exclude Skills */}
                <div className="flex flex-wrap gap-2">
                  <span className="font-medium w-auto flex items-center justify-center">
                    Exclude:
                  </span>

                  {/* Skills */}
                  {teamSkill.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => toggleExclude(skill)}
                      className={`baseButton rounded-full capitalize
                      ${
                        excludeSkills.includes(skill)
                          ? "border-red-500 bg-red-500 text-white shadow-lg shadow-red-500/40"
                          : "border-gray-300 text-gray-700 hover:border-red-400 hover:shadow-md  hover:text-red-600"
                      }
                    `}
                    >
                      {skill}
                    </button>
                  ))}

                  {/* Cleat Button */}
                  {excludeSkills.length > 1 && (
                    <button
                      onClick={() => {
                        setExcludeSkills([]);
                        setCurrentPage(1);
                      }}
                      className="clearButton"
                    >
                      {excludeSkills.length > 1 ? "Clear All" : "Clear"}
                    </button>
                  )}
                </div>
              </div>
            </>
          )}

          {/* ===== Pagination ===== */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </section>
    </>
  );
};

export default TeamMembers;
