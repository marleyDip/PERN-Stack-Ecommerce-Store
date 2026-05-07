import { Loader, OctagonAlert } from "lucide-react";
import Lottie from "lottie-react";
import loadingAnimation from "../assets/Loading.json";

import { useEffect, useMemo, useRef, useState } from "react";
import { axiosInstance } from "../lib/axios";
import { useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";

import TeamCardDetails from "../components/Team Members/TeamCardDetails";
import TeamCard from "../components/Team Members/TeamCard";
import TeamCard2 from "../components/Team Members/TeamCard2";

import Pagination from "../components/common/Pagination";
import MobileSelect from "../components/common/MobileSelect";

const TeamMembers = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const CardComponent = useMemo(
    () => (theme === "dark" ? TeamCard : TeamCard2),
    [theme],
  );

  const [team, setTeam] = useState([]); // filtered / paginated
  const [teamSkill, setTeamSkill] = useState([]); // never changes

  const useQuery = () => {
    const { search } = useLocation();
    return useMemo(() => new URLSearchParams(search), [search]);
  };

  // Parse initial query params
  const query = useQuery();
  const initialSkills = query.get("skills")?.split(",") || [];
  const initialExclude = query.get("exclude")?.split(",") || [];
  const initialMatchMode = query.get("mode") || "any";
  const initialPage = parseInt(query.get("page") || "1", 10);

  // state
  const [selectedSkills, setSelectedSkills] = useState(initialSkills);
  const [excludeSkills, setExcludeSkills] = useState(initialExclude);
  const [matchMode, setMatchMode] = useState(initialMatchMode);
  const [currentPage, setCurrentPage] = useState(initialPage);

  const [totalPages, setTotalPages] = useState(1); // total pages from backend
  const [loading, setLoading] = useState(false);
  const teamGridRef = useRef(null);
  const isFirstRender = useRef(true);

  // =================================
  // Fetch All Blogs With Total pages
  // =================================
  useEffect(() => {
    const fetchTeamMembers = async () => {
      setLoading(true);

      try {
        // const res = await axiosInstance.get(
        //   `/team/getAllTeamMember?page=${currentPage}`,
        // );

        let url = `/team/getAllTeamMember?page=${currentPage}`;

        // console.log(selectedSkills, matchMode);
        if (selectedSkills.length > 0) {
          url += `&skills=${selectedSkills.join(",")}`;
          url += `&mode=${matchMode}`;
        }

        // console.log(excludeTags);
        if (excludeSkills.length > 0) {
          url += `&exclude=${excludeSkills.join(",")}`;
        }

        const res = await axiosInstance.get(url);
        // console.log("Fetch All Team Members", res);

        setTeam(res.data.teamMembers || []);
        setTeamSkill(res.data.skills || []);
        setTotalPages(res.data.totalPages || 1);

        // only set once (or when no filters)
        // if (
        //   currentPage === 1 &&
        //   selectedSkills.length === 0 &&
        //   excludeSkills.length === 0
        // ) {
        //   setTeamSkill(res.data.skills || []);
        // }
      } catch (error) {
        console.error("Error fetching Team Members:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, [currentPage, selectedSkills, matchMode, excludeSkills]);

  // ==========
  // All Skills
  // ==========
  // Avoid recalculating skills on every render, Recalculates ONLY when teamSkill changes, optimized version
  // const allSkills = useMemo(() => {
  //   return Array.from(
  //     new Set(teamSkill.flatMap((member) => member.skills || [])),
  //   );
  // }, [teamSkill]);

  // This runs on every render, even if team didn’t change.
  // Set is NOT an array, thats why use - Array.from(new Set([...]));
  /* const allSkills = Array.from(
    new Set(teamSkill.flatMap((member) => member.skills || [])),
  ); */

  // Instead of array.from we could also do - [...new Set(array)]
  /* const allSkills = [
    ...new Set(teamSkill.flatMap((member) => member.skills || [])),
  ]; */

  // Alternative (older / slower way)
  /* const allSkills = [];
  teamSkill.forEach((member) => {
    member.skills?.forEach((skill) => {
      if (!allSkills.includes(skill)) {
        allSkills.push(skill);
      }
    });
  }); */

  // Check bug for all skills
  // useEffect(() => {
  //   console.log("TEAM SIZE:", team.length);
  // }, [team]);

  // ========================================
  // /blogs?skills=mern,react&exclude=node.js,postgresql&matchMode=all&page=1
  // Sync state → URL
  // ========================================
  useEffect(() => {
    const params = new URLSearchParams();

    if (selectedSkills.length > 0)
      params.set("skills", selectedSkills.join(","));
    if (excludeSkills.length > 0)
      params.set("exclude", excludeSkills.join(","));
    if (matchMode) params.set("mode", matchMode);
    if (currentPage > 0) params.set("page", currentPage);

    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  }, [
    selectedSkills,
    excludeSkills,
    matchMode,
    currentPage,
    navigate,
    location.pathname,
  ]);

  // ====================
  // Scroll View To Blogs
  // ====================
  useEffect(() => {
    // First render
    if (isFirstRender.current) {
      // Skip scroll on first load
      isFirstRender.current = false;
      return;
    }

    // Scroll only on subsequent changes (page, filters, exclude, matchMode)
    if (teamGridRef.current) {
      teamGridRef.current.scrollIntoView({
        behavior: "smooth", // animated scroll
        block: "start", // respects scroll-mt in Tailwind
      });
    }
  }, [currentPage, selectedSkills, excludeSkills, matchMode]);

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

  return (
    <section className="min-h-screen bg-background py-20">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-16">
        {/* ===== Header ===== */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <div className="flex flex-col items-center justify-center text-center mb-6">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2">
              Meet Our Team
            </h1>

            <div className="h-[3px] w-32 md:w-40 lg:w-48 bg-gradient-to-l from-transparent to-primary" />
            {/* <div className="h-[3px] w-32 md:w-40 lg:w-48 bg-gradient-to-r from-indigo-600 to-[#DDD9FF]" /> */}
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

        {team.length !== 0 && !loading ? (
          <>
            {/* ===== Team Section ===== */}
            <div
              ref={teamGridRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12 scroll-mt-24"
            >
              {team.map((member) => (
                <TeamCardDetails
                  key={member.id}
                  member={member}
                  navigate={navigate}
                />
              ))}
            </div>

            {/* ===== Team Section - CLEANER & MORE SCALABLE, Avoid repeating .map() twice ===== */}
            <div
              // ref={teamGridRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-12"
            >
              {team.map((member) => (
                <CardComponent key={member.id} member={member} />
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
              </div>

              {/* Clear Button */}
              <div className="flex flex-wrap mt-2 gap-2">
                {selectedSkills.length > 0 && (
                  <button
                    onClick={() => {
                      setSelectedSkills([]);
                    }}
                    className="clearButtonMobile bg-green-200 text-green-800 border-green-300
                    hover:bg-green-300"
                  >
                    Clear Included
                  </button>
                )}

                {excludeSkills.length > 0 && (
                  <button
                    onClick={() => {
                      setExcludeSkills([]);
                    }}
                    className="clearButtonMobile bg-amber-200 text-amber-800
                    border-amber-300
                    hover:bg-amber-300"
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
                      must contain selected skills
                    </div>

                    <div className="bg-white/10 rounded-md p-2 font-medium">
                      <span className="font-bold">Match ANY:</span> Team member
                      can have at least one selected skill
                    </div>

                    <div className="bg-white/10 rounded-md p-2 font-medium">
                      <span className="font-bold">Match ALL:</span> Team member
                      must contain all selected skills
                    </div>

                    <div className="bg-white/10 rounded-md p-2 font-medium">
                      <span className="font-bold">Exclude:</span> Team members
                      must NOT contain excluded skills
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
                  ${
                    selectedSkills.length === 0 ? "normalButton" : "hoverButton"
                  }
                `}
                >
                  All
                </button>

                {/* Skills */}
                {/* {team.map((member) => member.skills?.map((skill, index) => ))} */}
                {teamSkill.map((skill) => (
                  <button
                    key={skill}
                    onClick={() => {
                      setSelectedSkills((prev) =>
                        prev.includes(skill)
                          ? prev.filter((s) => s !== skill)
                          : [...prev, skill],
                      );
                      setCurrentPage(1);
                    }}
                    className={`baseButton rounded-full capitalize
                    ${
                      //selectedTags.includes(tag.toLowerCase())
                      selectedSkills.includes(skill)
                        ? "normalButton border-indigo-500"
                        : "border-gray-300 text-gray-700 hover:border-indigo-400 hover:shadow-md hover:text-indigo-600"
                    }
                  `}
                  >
                    {skill}
                    {/* {skill.charAt(0).toUpperCase() + skill.slice(1)} */}
                  </button>
                ))}
              </div>

              {/* Match Mode Toggle */}
              <div className="flex gap-3">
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
                    onClick={() => {
                      setExcludeSkills((prev) =>
                        prev.includes(skill)
                          ? prev.filter((s) => s !== skill)
                          : [...prev, skill],
                      );
                      setCurrentPage(1);
                    }}
                    className={`baseButton rounded-full capitalize
                    ${
                      excludeSkills.includes(skill)
                        ? "border-red-500 bg-red-500 text-white shadow-lg shadow-red-500/40"
                        : "border-gray-300 text-gray-700 hover:border-red-400 hover:shadow-md hover:text-red-600"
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

        {/* ===== Pagination Controls ===== */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </section>
  );
};

export default TeamMembers;

/* ===== Cloudinary Image Download =====
Got it — the reason your button is opening the image instead of downloading is because of how browsers handle the download attribute:
  - If the file is served with a different domain (like Cloudinary) and certain headers, some browsers ignore download and just open it.

  - If you also include target="_blank", it will always open in a new tab, not download.

  - Cloudinary by default serves images with Content-Disposition: inline, which tells the browser “show this file” instead of “download it.”

✅ Solid Fixes
1. Remove target="_blank"
<a
  href={member.resume.url}
  download={`${member.name}-resume.png`} // forces download filename
  onClick={(e) => e.stopPropagation()}
  className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-xl hover:scale-105 transition-transform"
>
  <DownloadCloud size={20} className="mr-2" />
  Download Resume
</a>

This tells the browser: “download instead of open.”
But Cloudinary may still override with inline.

2. Force Cloudinary to deliver as attachment
Modify the URL to include fl_attachment:
<a
  href={`${member.resume.url.replace("/upload/", "/upload/fl_attachment/")}`}
  className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-xl hover:scale-105 transition-transform"
>
  <DownloadCloud size={20} className="mr-2" />
  Download Resume
</a>

Example:
https://res.cloudinary.com/<cloud_name>/image/upload/fl_attachment/v123456/Ecommerce_Store/Team_Members/Resume/md-akbar-mia.png

That forces the browser to download the file instead of opening it.

3. Optional: Custom filename
You can also specify a filename in the transformation:
/upload/fl_attachment:resume-md-akbar-mia/

This makes the downloaded file name resume-md-akbar-mia.png.

🎯 Bottom Line
- Without fl_attachment → Cloudinary serves images inline → browser opens them.
- With fl_attachment → Cloudinary sets Content-Disposition: attachment → browser downloads them.

*/

/*  const team = [
    {
      name: "Md Sofian Hasan",
      role: "Founder & CEO",
      image: "/team/team1.jpg",
      facebook: "https://www.facebook.com/MarleyDip1/",
      linkedin: "https://www.linkedin.com/in/marleydip/",
      github: "https://github.com/marleyDip",
      bio: "Passionate about building seamless e-commerce experiences and delivering top-notch customer service.",
    },
    {
      name: "Dip Akand",
      role: "IT Specialist",
      image: "/team/team2.jpg",
      facebook: "https://www.facebook.com/MarleyDip1/",
      linkedin: "https://www.linkedin.com/in/marleydip/",
      github: "https://github.com/marleyDip",
      bio: "Leads the technology team, ensuring our platform is fast, secure, and reliable.",
    },
    {
      name: "Md Sofian Hasan",
      role: "Founder & CEO",
      image: "/team/.jpg",
      facebook: "https://www.facebook.com/MarleyDip1/",
      linkedin: "https://www.linkedin.com/in/marleydip/",
      github: "https://github.com/marleyDip",
      bio: "Passionate about building seamless e-commerce experiences and delivering top-notch customer service.",
    },
    {
      name: "Dip Akand",
      role: "IT Specialist",
      image: "/team/team2.jpg",
      facebook: "https://www.facebook.com/MarleyDip1/",
      linkedin: "https://www.linkedin.com/in/marleydip/",
      github: "https://github.com/marleyDip",
      bio: "Leads the technology team, ensuring our platform is fast, secure, and reliable.",
    },
    {
      name: "Md Sofian Hasan",
      role: "Founder & CEO",
      image: "/team/team1.jpg",
      facebook: "https://www.facebook.com/MarleyDip1/",
      linkedin: "https://www.linkedin.com/in/marleydip/",
      github: "https://github.com/marleyDip",
      bio: "Passionate about building seamless e-commerce experiences and delivering top-notch customer service.",
    },
    {
      name: "Dip Akand",
      role: "IT Specialist",
      image: "/team/team2.jpg",
      facebook: "https://www.facebook.com/MarleyDip1/",
      linkedin: "https://www.linkedin.com/in/marleydip/",
      github: "https://github.com/marleyDip",
      bio: "Leads the technology team, ensuring our platform is fast, secure, and reliable.",
    },
  ];
*/

// If your theme is controlled purely by Tailwind’s dark class:
// ⚠️ Works, but:Renders both sections, Slightly less efficient

/* Team Section Hybrid */

/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
    {theme === "dark"
      ? team.map((member, index) => (
          <TeamCard key={index} member={member} />
        ))
      : team.map((member, index) => (
          <TeamCard2 key={index} member={member} />
        ))}
  </div>
*/

/* <div className="hidden dark:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
    {team.map((member, index) => (
      <TeamCard key={index} member={member} />
    ))}
  </div>
*/

/* <div className="dark:hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
    {team.map((member, index) => (
      <TeamCard2 key={index} member={member} />
    ))}
  </div>
*/

/* const allSkills = Array.from(
  new Set(team.flatMap((member) => member.skills || [])),
);

🧠 What this does (in one sentence)
It collects all skills from all team members and removes duplicates.

Step-by-step explanation 👇
1️⃣ team
Your team array looks like this:

team = [
  { name: "John", skills: ["react", "mern", "tailwind"] },
  { name: "Sara", skills: ["node", "mern"] },
  { name: "Alex", skills: ["react", "postgres"] },
];

2️⃣ team.flatMap(...)
team.flatMap((member) => member.skills || [])
What flatMap does:
Loops through each member

Returns member.skills

Flattens everything into ONE array

Result 👇
[
  "react",
  "mern",
  "tailwind",
  "node",
  "mern",
  "react",
  "postgres"
]

📌 Notice duplicates: "react", "mern"

3️⃣ member.skills || []
Why this part?
(member) => member.skills || []
If a member has no skills: { name: "Bob" }

Then:
member.skills → undefined
undefined.flatMap() ❌ crash

So we safely return: []
✔ Prevents runtime errors
✔ Defensive programming

4️⃣ new Set(...)
new Set([...])

A Set:
Stores unique values only
Automatically removes duplicates

Input: ["react", "mern", "tailwind", "node", "mern", "react"]

Output (Set):

    Set {
      "react",
      "mern",
      "tailwind",
      "node",
      "postgres"
    }

Duplicates are gone 🔥

5️⃣ Array.from(...)
A Set is not an array, so we convert it:

Array.from(new Set(...))
Final result 👇

[
  "react",
  "mern",
  "tailwind",
  "node",
  "postgres"
]
🎉 This is your unique skill list

✅ Final visual flow
team
 ↓
flatMap → one big array
 ↓
Set → remove duplicates
 ↓
Array.from → usable array

🔥 Why this is the BEST solution
✅ No duplicates
✅ Handles missing skills
✅ Clean & readable
✅ Very fast
✅ Industry standard

🧪 Alternative (older / slower way ❌)
const allSkills = [];
team.forEach((member) => {
  member.skills?.forEach((skill) => {
    if (!allSkills.includes(skill)) {
      allSkills.push(skill);
    }
  });
});

❌ Longer
❌ Slower
❌ Less readable

🏆 Best practice (what you’re using)
const allSkills = Array.from(
  new Set(team.flatMap((member) => member.skills || [])),
);

This is clean senior-level JavaScript 👏

==============================================
You want to avoid recalculating skills on every render,

especially when:
Pagination changes
Filters change
Theme changes
Parent re-renders

🧠 Problem (without useMemo)
const allSkills = Array.from(
  new Set(team.flatMap((member) => member.skills || [])),
);

❌ This runs on every render, even if team didn’t change.

✅ Solution: useMemo
✅ Correct & optimized version

const allSkills = useMemo(() => {
  return Array.from(
    new Set(team.flatMap((member) => member.skills || [])),
  );
}, [team]);

🔍 What this does (simple words)

React remembers the result

Recalculates ONLY when team changes
Skips unnecessary work on:

Page change
Skill select
Theme change
Re-renders

⚡ Faster
🧠 Smarter
🔥 Cleaner

📊 Before vs After
Scenario	    Without useMemo	   With useMemo
Change page	  Recalculates ❌	  Skipped ✅
Toggle skill	Recalculates ❌	  Skipped ✅
Team fetch	  Recalculates ✅	  Recalculates ✅
Theme change	Recalculates ❌	  Skipped ✅


==================================================
🧠 What is Array.from()?

Array.from() creates a real JavaScript array from something that is:

iterable (like Set, Map, String)
or array-like (has length, like arguments, NodeList)

👉 Syntax
Array.from(iterable, mapFn?, thisArg?)

✅ Basic Example
Array.from("HELLO");

👉 Result: ["H", "E", "L", "L", "O"]

Because strings are iterable.

🔁 Why we used it in your code
const allSkills = Array.from(
  new Set(team.flatMap((member) => member.skills || []))
);

Let’s go step by step 👇

1️⃣ team.flatMap(...)
team.flatMap((member) => member.skills || [])

If team looks like:
[
  { skills: ["mern", "react"] },
  { skills: ["node", "react"] }
]


Result: ["mern", "react", "node", "react"]

🧠 flatMap = map + flatten (1 level)

2️⃣ new Set(...)
new Set(["mern", "react", "node", "react"]);

Result: Set { "mern", "react", "node" }

✅ Set removes duplicates automatically

But ⚠️ Set is NOT an array

3️⃣ Array.from(Set)
Array.from(new Set([...]));

Result: ["mern", "react", "node"]


🎉 Now it’s a real array again — usable with:

.map()
.filter()
.includes()

JSX rendering

🔥 Why not just use [...]?

You could also do: [...new Set(array)]

But Array.from() is clearer and more explicit, especially for learning and readability.

🎯 Real-world use cases
Convert NodeList to array
const buttons = Array.from(document.querySelectorAll("button"));

Convert arguments to array
function test() {
  const args = Array.from(arguments);
}

Map while converting
Array.from([1, 2, 3], (n) => n * 2);
// [2, 4, 6]

🧠 Mental Model
Array.from = “Make this thing an array”

⚡ TL;DR
Part	Purpose
flatMap	Combine all skills
Set	Remove duplicates
Array.from	Convert Set → Array

*/

/* ===== tooltip button =====
  <div className="relative inline-flex items-center justify-center">
    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-400" />
    <OctagonAlert className="w-8 h-8 text-neutral-700 dark:text-neutral-200" />
  </div>

  <div className="inline-flex items-center justify-center rounded-full border border-neutral-300 dark:border-neutral-600 bg-background transition-all duration-300 hover:border-neutral-500">
    <OctagonAlert className="w-8 h-8 text-neutral-600 dark:text-neutral-300" />
  </div>

  <div className="inline-flex items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 p-[2px] shadow-inner shadow-black/40 transition-transform duration-300 hover:scale-110">
    <OctagonAlert className="w-8 h-8 text-black/80" />
  </div>
*/

/* const Icon = SOCIAL_ICON_MAP[social.platform.toLowerCase()];

🔹 1. What is SOCIAL_ICON_MAP?
const SOCIAL_ICON_MAP = {
  facebook: Facebook,
  linkedin: Linkedin,
  github: Github,
  whatsapp: MessageCircle,
};

👉 This is just a JavaScript object
👉 key = platform name
👉 value = React Icon component

Think of it like a dictionary:

🔹 2. What is social.platform?

From your backend:

social = {
  platform: "github",
  url: "https://github.com/marleyDip"
};

So: social.platform === "github"

🔹 3. Why .toLowerCase()?
Sometimes backend sends:
"GitHub"
"Github"
"GITHUB"

But your object keys are lowercase:
github
facebook
linkedin

So we normalize it: social.platform.toLowerCase()

Now it becomes: "github"

🔹 4. What does this line REALLY do?
const Icon = SOCIAL_ICON_MAP[social.platform.toLowerCase()];

Step-by-step:
social.platform.toLowerCase()
// → "github"
SOCIAL_ICON_MAP["github"]
// → Github (the component)
const Icon = Github;

🔹 5. How is <Icon /> valid JSX?

Because React components are just functions.

const Icon = Github;

Now JSX: <Icon size={20} /
is the SAME as: <Github size={20} />

💡 React allows dynamic components like this.

🔹 6. Why this is powerful

Without this:
if (platform === "facebook") return <Facebook />
if (platform === "github") return <Github />

❌ messy
❌ not scalable

With this: SOCIAL_ICON_MAP[platform]

✅ clean
✅ scalable
✅ just add new platforms

🔹 7. What if platform doesn’t exist?
const Icon = SOCIAL_ICON_MAP["tiktok"];
// Icon = undefined

So we safely do: if (!Icon) return null;


Which means:
👉 don’t render anything
🧠 Final mental model (important)
Object lookup → dynamic component → JSX render
"github" → SOCIAL_ICON_MAP → Github → <Github />
*/

// ======
// Button
// ======
/* Resume button
  {member.resume?.url && (
    <div className="mt-6 flex justify-center">
      <a
        href={member.resume.url}
        target="_blank"
        href={member.resume.url.replace(
          "/upload/",
          "/upload/fl_attachment:resume-" + member.slug + "/",
        )}
        href={getDownloadUrl(
          member.resume?.url,
          `${member.slug}-resume`,
        )}
        onClick={(e) => e.stopPropagation()} // prevents card navigation
        className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-xl hover:scale-105 transition-transform"
        className="px-6 py-3 rounded-xl bg-white/10 backdrop-blur-lg border border-cyan-300/30 text-cyan-200 font-semibold shadow-[0_0_15px_rgba(0,255,255,0.4)] hover:shadow-[0_0_25px_rgba(0,255,255,0.7)] hover:scale-105 active:scale-95 transition-all duration-300"
      >
        <DownloadCloud size={20} className="mr-2" />
        Download Resume
      </a>
    </div>
  )}
*/

/* Button
  <div className="flex gap-6 justify-center mt-8">
    <button className="group relative px-6 py-3 rounded-xl bg-white/20 backdrop-blur-md border border-gray-300/40 text-gray-800 font-semibold overflow-hidden shadow-md transition-all duration-300">
      <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
        📄 View Resume
      </span>

      <span className="absolute inset-0 bg-gradient-to-t from-indigo-500 to-purple-500 transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0" />
    </button>

    <button className="group relative px-6 py-3 rounded-xl bg-white/20 backdrop-blur-md border border-gray-300/40 text-gray-800 font-semibold overflow-hidden shadow-md transition-all duration-300">
      <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
        ⬇️ Download Resume
      </span>

      <span className="absolute inset-0 bg-gradient-to-t from-green-400 to-teal-500 transform translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0" />
    </button>
  </div>
*/

//  followed immediately by your full phone number, including the plus sign and country code (e.g., wa.me/+919876543210).
