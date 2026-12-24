import { ProductsHeroSection } from "@/components/ui/ProductsHeroSection";
import { Product1 } from "@/components/ui/Product1";
import TotallyRentResultsGoal from "@/components/ui/TotallyRentResultsGoal";

export default function Products() {
  return (
    <main className="relative">
      <div className="relative z-10">
        <ProductsHeroSection />
        <Product1 />
        <TotallyRentResultsGoal />
      </div>
    </main>
  );
}