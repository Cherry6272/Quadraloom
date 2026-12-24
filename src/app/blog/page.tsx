import { Blog } from "@/components/ui/blog";
import Newsletter from "@/components/ui/newsletter";

export default function BlogPage() {
  return (
    <main className="relative">
      <div className="relative z-10">
        <Blog />
        <Newsletter />
      </div>
    </main>
  );
}