import { TeamShowcase, TeamMember } from "@/components/ui/TeamShowcase";

const boardMembers: TeamMember[] = [
  {
    name: "CHERAN RAJU",
    role: "Board Member",
    imageSrc: "/assets/team-4.png",
    themeColor: "bg-amber-600",
  },
  {
    name: "MAURYA",
    role: "Board Member",
    imageSrc: "/assets/team-2.png",
    themeColor: "bg-blue-600",
  },
];

export default function TeamShowcaseSection() {
  return (
    <TeamShowcase
      title="Board Members"
      description="Meet the board members guiding QuadraLoom's vision, engineering, and product strategy."
      members={boardMembers}
    />
  );
}
