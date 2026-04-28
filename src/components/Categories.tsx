import { categories } from "@/data/products";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const CategoryGrid = () => (
  <section className="py-20 border-t border-border/60">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 anim-fade-up">
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary">EXPLORE</span>
        <h2 className="font-display text-3xl sm:text-4xl mt-3">SHOP BY CATEGORY</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((c, i) => (
          <Link
            to={`/${c.name.toLowerCase()}`}
            key={c.name}
            className={`relative group rounded-2xl overflow-hidden border border-border/60 cursor-pointer shadow-card hover:shadow-elegant transition-all hover:-translate-y-1 anim-fade-up delay-${(i+1)*100}`}
            style={{ aspectRatio: "3/4" }}
          >
            <img src={c.img} alt={c.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/15 to-transparent" />
            <div className={`absolute inset-0 bg-gradient-to-t opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${c.accent}`} />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-background">
              <div className="flex items-end justify-between">
                <div>
                  <h3 className="font-display text-xl tracking-wide">{c.name}</h3>
                  <p className="text-[10px] text-background/80 mt-1 tracking-wider">{c.count}</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-background/15 backdrop-blur-md flex items-center justify-center group-hover:bg-background group-hover:text-foreground transition-all">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export const DealsBanner = () => (
  <section className="py-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-4">
        {[
          { tag: "New Collection", tagColor: "text-warm", title: "ETHNIC EDIT", text: "Handcrafted kurtas, suits & more for the festive season", img: "ethnic-collection-india-pant" },
          { tag: "Trending Now", tagColor: "text-primary", title: "WESTERN WEAR", text: "Jeans, tops, dresses & everything in vogue", img: "western-casual-wear-pant" },
        ].map((d) => (
          <div key={d.title} className="relative rounded-2xl overflow-hidden border border-border/60 group cursor-pointer shadow-card" style={{ aspectRatio: "16/7" }}>
            <img src={`https://picsum.photos/seed/${d.img}/1200/525.jpg`} alt={d.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/0" />
            <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-10">
              <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${d.tagColor}`}>{d.tag}</span>
              <h3 className="font-display text-2xl sm:text-3xl mt-2 tracking-wide text-foreground">{d.title}</h3>
              <p className="text-xs text-muted-foreground mt-2 max-w-xs">{d.text}</p>
              <button className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                EXPLORE NOW <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
