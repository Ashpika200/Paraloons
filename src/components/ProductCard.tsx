import { Heart, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export const ProductCard = ({ p }: { p: Product }) => {
  const { add } = useCart();
  const { add: addToWishlist, remove: removeFromWishlist, isInWishlist } = useWishlist();
  const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);
  const isWishlisted = isInWishlist(p.id);

  return (
    <div className="group relative bg-card rounded-2xl overflow-hidden border border-border/60 hover:shadow-elegant hover:-translate-y-1 transition-all duration-300">
      <div className="relative overflow-hidden bg-secondary/40" style={{ aspectRatio: "3/4" }}>
        <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        {p.tag && (
          <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-md text-[9px] font-bold tracking-widest ${
            p.tag === "BESTSELLER" ? "bg-warm text-primary-foreground" :
            p.tag === "NEW" || p.tag === "JUST IN" ? "bg-success text-primary-foreground" :
            p.tag === "PREMIUM" ? "bg-accent text-accent-foreground" :
            "bg-sale text-primary-foreground"
          }`}>
            {p.tag}
          </span>
        )}
        <button
          onClick={(e) => { 
            e.stopPropagation(); 
            if (isWishlisted) {
              removeFromWishlist(p.id);
            } else {
              addToWishlist(p);
            }
          }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-background/90 backdrop-blur shadow-sm flex items-center justify-center hover:scale-110 transition-transform"
          aria-label="Wishlist"
        >
          <Heart className={`w-4 h-4 transition-colors ${isWishlisted ? "fill-sale text-sale" : "text-foreground/60"}`} />
        </button>
        <div className="absolute bottom-0 inset-x-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={() => add(p)}
            className="w-full py-2.5 bg-foreground text-background text-[11px] font-bold tracking-widest rounded-xl hover:bg-primary transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-3.5 h-3.5" /> ADD TO BAG
          </button>
        </div>
      </div>
      <div className="p-3.5">
        <p className="text-[10px] text-muted-foreground tracking-wider uppercase font-semibold">{p.brand}</p>
        <h4 className="text-sm font-medium mt-1 truncate text-foreground">{p.name}</h4>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-base font-bold text-foreground">₹{p.price.toLocaleString()}</span>
          <span className="text-xs text-muted-foreground line-through">₹{p.mrp.toLocaleString()}</span>
          <span className="text-[11px] font-bold text-success">{off}% OFF</span>
        </div>
        {p.colors && (
          <div className="flex items-center gap-1.5 mt-2.5">
            {p.colors.map((c, i) => (
              <span key={i} className="w-3.5 h-3.5 rounded-full border border-border" style={{ background: c }} />
            ))}
            <span className="ml-1 text-[10px] text-muted-foreground">+{p.colors.length} colors</span>
          </div>
        )}
        <div className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground">
          <Star className="w-3 h-3 fill-warm text-warm" />
          <span className="font-semibold text-foreground">4.{3 + (p.id % 6)}</span>
          <span>({100 + p.id * 7})</span>
        </div>
      </div>
    </div>
  );
};
