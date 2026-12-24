import { TeamShowcase, TeamMember } from "@/components/ui/TeamShowcase";

// Sample data for the demo
const developers: TeamMember[] = [
  {
    name: "CHERAN RAJU",
    role: "",
    imageSrc: "/assets/team-4.png",
    themeColor: "bg-yellow-500", // Yellow
  },
];

export default function TeamShowcaseSection() {
  return <TeamShowcase title="Our founding members" members={developers} />;
}
