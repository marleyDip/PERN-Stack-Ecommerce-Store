import { Loader } from "lucide-react";
import Lottie from "lottie-react";
import loadingAnimation from "../assets/Loading.json";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { axiosInstance } from "../lib/axios";

import TeamMemberDetail from "../components/Team Members/TeamMemberDetail";
import { buildSEO } from "../utils/seo";
import AppHelmet from "../components/AppHelmet";
import { buildTeamMemberSchema } from "../utils/seoSchema";

export default function TeamMemberDetailPage() {
  const { teamMemberSlug } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMember() {
      setLoading(true);

      try {
        // fetch from API
        const res = await axiosInstance.get(
          `/team/singleTeamMember/${teamMemberSlug}`,
        );

        // console.log("Fetch Single Team Members", res);

        setMember(res.data.teamMemberData);
      } catch (err) {
        console.error("Failed to load member", err);
      } finally {
        setLoading(false);
      }
    }

    fetchMember();
  }, [teamMemberSlug]);

  // console.log("Member Data", member);

  // fetch member data from state
  //const teamMember = member.find((m) => m.slug === teamMemberSlug);

  // =======
  // Loading
  // =======
  if (loading) {
    return (
      <div className="flex items-center justify-center space-x-2 min-h-screen">
        <Loader className="size-10 animate-spin" />

        <p className="text-muted-foreground text-base sm:text-lg font-bold text-center">
          Loading member details…
        </p>
      </div>
    );
  }

  // ===
  // SEO
  // ===
  const seo = buildSEO({
    type: "team-member",
    member,
  });

  return member ? (
    <>
      {/* ===== SEO META ===== */}
      <AppHelmet
        key={member?.id}
        {...seo}
        type="profile"
        member={member}
        image={member?.image?.url}
        schema={buildTeamMemberSchema(member)}
      />

      {/* ===== Team Content ===== */}
      <TeamMemberDetail member={member} />
    </>
  ) : (
    <div className="flex flex-col items-center justify-center col-span-full my-32">
      <Lottie
        animationData={loadingAnimation}
        loop
        className="w-64 h-64 sm:w-80 sm:h-80"
      />

      <p className="text-muted-foreground text-base sm:text-lg font-bold text-center">
        Member not found!
      </p>
    </div>
  );
}
