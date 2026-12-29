import { TeamShowcase, TeamMember } from "@/components/ui/TeamShowcase";

const boardMembers: TeamMember[] = [
  {
    name: "CHERAN RAJU",
    role: "Founder",
    imageSrc: "/assets/team-4.png",
    themeColor: "bg-amber-600",
  },
  {
    name: "MAURYA",
    role: "Board of Directors",
    imageSrc: "/assets/team-2.png",
    themeColor: "bg-blue-600",
  },
];

export default function TeamShowcaseSection() {
  return (
    <TeamShowcase
      title="Leadership & Board"
      description="Meet the leadership guiding QuadraLoom's vision, engineering, and product strategy."
      members={boardMembers}
    />
  );
}
