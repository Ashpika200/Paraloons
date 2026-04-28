import { Link } from "react-router-dom";
import { ProductCard } from "./ProductCard";
import { products, type Product } from "@/data/products";
import { ChevronRight, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

type Props = {
  title: string;
  eyebrow: string;
  heroImg: string;
  filter: (p: Product) => boolean;
  accentClass?: string;
};

const SORTS = ["Recommended", "Price: Low to High", "Price: High to Low", "Discount %", "Newest"] as const;

export const CategoryPage = ({ title, eyebrow, heroImg, filter, accentClass = "text-primary" }: Props) => {
  const all = useMemo(() => products.filter(filter), [filter]);
  const [sort, setSort] = useState<(typeof SORTS)[number]>("Recommended");
  const [maxPrice, setMaxPrice] = useState(3000);
  const [openFilters, setOpenFilters] = useState(false);

  const sorted = useMemo(() => {
    const list = all.filter((p) => p.price <= maxPrice);
    switch (sort) {
      case "Price: Low to High": return [...list].sort((a, b) => a.price - b.price);
      case "Price: High to Low": return [...list].sort((a, b) => b.price - a.price);
      case "Discount %": return [...list].sort((a, b) => (b.mrp - b.price)/b.mrp - (a.mrp - a.price)/a.mrp);
      case "Newest": return [...list].sort((a, b) => b.id - a.id);
      default: return list;
    }
  }, [all, sort, maxPrice]);

  return (
    <div>
      {/* Hero banner */}
      <section className="relative overflow-hidden border-b border-border/60" style={{ minHeight: "320px" }}>
        <div className="absolute inset-0">
          <img src={heroImg} alt={title} className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-4">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-foreground font-semibold">{title}</span>
          </nav>
          <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${accentClass}`}>{eyebrow}</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl mt-2">{title}</h1>
          <p className="mt-3 text-muted-foreground text-sm max-w-md">
            {sorted.length} styles available. Free shipping on orders above ₹999.
          </p>
        </div>
      </section>

      {/* Toolbar */}
      <div className="sticky top-16 z-30 glass-light border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <button
            onClick={() => setOpenFilters((o) => !o)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border text-xs font-semibold hover:bg-secondary transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
          </button>
          <div className="flex items-center gap-2">
            <label className="text-xs text-muted-foreground hidden sm:inline">Sort by:</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="text-xs font-semibold bg-card border border-border rounded-xl px-3 py-2 focus:outline-none focus:border-primary"
            >
              {SORTS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        {openFilters && (
          <div className="border-t border-border/60 bg-card anim-slide-down">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-6 flex-wrap">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-muted-foreground">Max price:</span>
                <input
                  type="range"
                  min={300}
                  max={3000}
                  step={100}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(+e.target.value)}
                  className="accent-primary"
                />
                <span className="text-xs font-bold w-16">₹{maxPrice}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Grid */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {sorted.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-display text-2xl">No products match your filters</p>
              <p className="text-muted-foreground text-sm mt-2">Try adjusting your price range.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {sorted.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
