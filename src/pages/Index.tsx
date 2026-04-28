import { Hero } from "@/components/Hero";
import { CategoryGrid, DealsBanner } from "@/components/Categories";
import { ProductsSection, NewArrivals } from "@/components/ProductsSection";
import { Newsletter } from "@/components/FooterArea";

const Index = () => (
  <>
    <Hero />
    <CategoryGrid />
    <DealsBanner />
    <ProductsSection />
    <NewArrivals />
    <Newsletter />
  </>
);

export default Index;
