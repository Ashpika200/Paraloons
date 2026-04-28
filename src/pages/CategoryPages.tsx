import { CategoryPage } from "@/components/CategoryPage";

const heroes: Record<string, string> = {
  women: "https://picsum.photos/seed/women-collection-banner/1920/600.jpg",
  men: "https://picsum.photos/seed/men-collection-banner/1920/600.jpg",
  kids: "https://picsum.photos/seed/kids-collection-banner/1920/600.jpg",
  footwear: "https://picsum.photos/seed/footwear-collection-banner/1920/600.jpg",
  accessories: "https://picsum.photos/seed/accessories-collection-banner/1920/600.jpg",
  sale: "https://picsum.photos/seed/sale-collection-banner/1920/600.jpg",
};

export const WomenPage = () => (
  <CategoryPage title="Women" eyebrow="Trending Styles" heroImg={heroes.women}
    filter={(p) => p.category === "women"} accentClass="text-primary" />
);

export const MenPage = () => (
  <CategoryPage title="Men" eyebrow="Just Dropped" heroImg={heroes.men}
    filter={(p) => p.category === "men"} accentClass="text-accent" />
);

export const KidsPage = () => (
  <CategoryPage title="Kids" eyebrow="Little Trendsetters" heroImg={heroes.kids}
    filter={(p) => p.category === "kids"} accentClass="text-success" />
);

export const FootwearPage = () => (
  <CategoryPage title="Footwear" eyebrow="Step Out in Style" heroImg={heroes.footwear}
    filter={(p) => /shoes|sneaker|jeans|chino/i.test(p.name) || p.id % 3 === 0} accentClass="text-warm" />
);

export const AccessoriesPage = () => (
  <CategoryPage title="Accessories" eyebrow="Complete the Look" heroImg={heroes.accessories}
    filter={(p) => p.id % 2 === 0} accentClass="text-accent" />
);

export const SalePage = () => (
  <CategoryPage title="Sale" eyebrow="End of Season — Up to 50% Off" heroImg={heroes.sale}
    filter={(p) => (p.mrp - p.price) / p.mrp >= 0.45} accentClass="text-sale" />
);
