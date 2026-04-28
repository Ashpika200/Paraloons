import { useMemo, useState } from "react";
import { products, newArrivals } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

const TABS = ["all", "women", "men", "kids"] as const;

export const ProductsSection = () => {
  const [tab, setTab] = useState<(typeof TABS)[number]>("all");
  const [visible, setVisible] = useState(8);

  const filtered = useMemo(
    () => (tab === "all" ? products : products.filter((p) => p.category === tab)),
    [tab]
  );
  const shown = filtered.slice(0, visible);

  return (
    <section id="products" className="py-20 border-t border-border/60 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary">CURATED FOR YOU</span>
            <h2 className="font-display text-3xl sm:text-4xl mt-3">TRENDING NOW</h2>
          </div>
          <div className="flex gap-1 bg-secondary p-1 rounded-xl self-start sm:self-auto">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => { setTab(t); setVisible(8); }}
                className={`px-4 py-2 text-xs font-semibold rounded-lg capitalize transition-all ${
                  tab === t ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {shown.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>

        {visible < filtered.length && (
          <div className="text-center mt-10">
            <button
              onClick={() => setVisible((v) => v + 8)}
              className="px-8 py-3 border-2 border-border rounded-full text-sm font-bold hover:bg-foreground hover:text-background transition-all"
            >
              LOAD MORE
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export const NewArrivals = () => {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  return (
    <section className="py-20 border-t border-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-accent">FRESH DROPS</span>
            <h2 className="font-display text-3xl sm:text-4xl mt-3">NEW ARRIVALS</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => scroll(-1)} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={() => scroll(1)} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div ref={ref} className="flex gap-5 overflow-x-auto pb-4 no-scrollbar snap-x">
          {newArrivals.map((p) => (
            <div key={p.id} className="w-[260px] flex-shrink-0 snap-start">
              <ProductCard p={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
