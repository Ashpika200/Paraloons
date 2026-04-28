import { X, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export const WishlistSidebar = () => {
  const { isOpen, close, items, remove } = useWishlist();
  const { add } = useCart();

  if (!isOpen) return null;

  const moveToBag = (item: typeof items[0]) => {
    add(item);
    remove(item.id);
  };

  return (
    <div className="fixed inset-0 z-[70]">
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={close} />
      <div className="absolute right-0 top-0 h-full w-full sm:w-96 bg-card border-l border-border flex flex-col anim-slide-down">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-sale" />
            <span className="font-display text-lg tracking-[0.18em]">WISHLIST</span>
            <span className="text-xs text-muted-foreground">({items.length} items)</span>
          </div>
          <button onClick={close} className="p-2 hover:bg-secondary rounded-xl"><X className="w-5 h-5" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center mb-4">
                <Heart className="w-10 h-10 text-muted-foreground" />
              </div>
              <p className="text-foreground font-semibold">Your wishlist is empty</p>
              <p className="text-muted-foreground text-xs mt-1">Save items you love for later</p>
              <button onClick={close} className="mt-6 px-6 py-2.5 bg-foreground text-background text-xs font-bold rounded-full hover:bg-primary transition-colors">CONTINUE SHOPPING</button>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 p-3 rounded-xl bg-secondary/40 border border-border/60 anim-slide-down">
                  <img src={item.img} alt={item.name} className="w-20 h-24 object-cover rounded-lg flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-muted-foreground tracking-wider uppercase font-semibold">{item.brand}</p>
                    <h4 className="text-xs font-semibold mt-0.5 truncate">{item.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm font-bold">₹{item.price.toLocaleString()}</span>
                      <span className="text-[10px] text-muted-foreground line-through">₹{item.mrp.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2.5">
                      <button 
                        onClick={() => moveToBag(item)} 
                        className="flex-1 py-2 bg-foreground text-background text-[10px] font-bold rounded-lg hover:bg-primary transition-colors flex items-center justify-center gap-1"
                      >
                        <ShoppingBag className="w-3 h-3" /> MOVE TO BAG
                      </button>
                      <button 
                        onClick={() => remove(item.id)} 
                        className="p-2 text-muted-foreground hover:text-sale transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border p-6 bg-gradient-soft">
            <Link to="/" onClick={close} className="block w-full py-3.5 border-2 border-border text-foreground text-sm font-bold rounded-2xl hover:bg-secondary transition-all text-center">
              CONTINUE SHOPPING
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
