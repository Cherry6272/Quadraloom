import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { cn } from "@/lib/utils";

const blogPosts = [
  {
    category: "PropTech",
    date: "June 2026",
    title: "How Sobha Connects Communities Through Smart Management Systems",
    description: "An inside look at the design and implementation of a next-generation community management platform built for Sobha. Discover how we bridged gap points to connect lives and streamline residential operations.",
    imageSrc: "/assets/sobha_community.png"
  },
  {
    category: "Inventory & HRM",
    date: "June 2026",
    title: "Simplifying Stock & Staff: The MDJ Management Story",
    description: "A comprehensive look at building MDJ's core inventory software. We redesigned traditional warehousing flows, putting real-time stock control and employee staffing at their fingertips.",
    imageSrc: "/assets/mdj_warehouse.png"
  },
  {
    category: "Development",
    date: "May 2026",
    title: "Architecting a Scalable Business Portfolio for SNV Industries",
    description: "Explore the development roadmap for SNV Industries' new digital portfolio. Learn how we built a highly responsive showcase to manage corporate achievements and market leadership.",
    imageSrc: "/assets/snv_machinery.png"
  },
  {
    category: "Web Infra",
    date: "May 2026",
    title: "Behind the Scenes of Matrix Realty's Multi-Dimensional Portfolios",
    description: "Discover how we created advanced, multi-dimensional web portfolio infrastructures for Matrix Realty to showcase premium properties dynamically across all screen sizes.",
    imageSrc: "/assets/matrix_architecture.png"
  },
  {
    category: "CRM",
    date: "April 2026",
    title: "Custom Enterprise CRM: Boosting Operational Ease for TSF",
    description: "We worked with TSF to build an enterprise CRM from scratch. By focusing on user behavior paths, we simplified customer relationships and maximized day-to-day operational ease.",
    imageSrc: "/assets/tsf_crm.png"
  },
  {
    category: "Interactive Design",
    date: "April 2026",
    title: "SSN: Experiencing Music and Sound in a Visual Medium",
    description: "A deep dive into how we enabled SSN's clients to experience tunes visually. Using advanced interactive shaders and SVG-based animations, we brought music and acoustics to life on screen.",
    imageSrc: "/assets/ssn_acoustics.png"
  }
];

export function Blog() {
  return (
    <div className="w-full py-20 lg:py-40">
      <div className="container mx-auto flex flex-col gap-14">
        <div className="flex w-full flex-col sm:flex-row sm:justify-between sm:items-center gap-8">
          <h4 className="text-3xl md:text-5xl tracking-tighter max-w-xl font-regular text-white">
            Client Success & Project Spotlights
          </h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => {
            const isFeatured = index === 0;
            return (
              <div
                key={index}
                className={cn(
                  "flex flex-col gap-4 cursor-pointer bg-white dark:bg-zinc-900 border-2 border-zinc-900 dark:border-white rounded-lg shadow-[4px_4px_0px_0px] shadow-zinc-900 dark:shadow-white p-4",
                  isFeatured ? "md:col-span-2" : ""
                )}
              >
                <div className="bg-muted rounded-md aspect-video relative">
                  <Image
                    src={post.imageSrc}
                    alt={post.title}
                    fill
                    className="object-cover rounded-md animate-fade-in-up"
                  />
                </div>
                <div className="flex flex-row gap-4 items-center">
                  <Badge>{post.category}</Badge>
                  <p className="flex flex-row gap-2 text-sm items-center">
                    <span className="text-zinc-900 dark:text-white">Date: </span>{" "}
                    <span className="text-zinc-900 dark:text-white">{post.date}</span>
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <h3
                    className={cn(
                      "max-w-3xl tracking-tight text-zinc-900 dark:text-white",
                      isFeatured ? "text-4xl" : "text-2xl"
                    )}
                  >
                    {post.title}
                  </h3>
                  <p className="max-w-3xl text-zinc-900 dark:text-white text-base">
                    {post.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
