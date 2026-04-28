import { X, ShoppingBag, Minus, Plus, Trash2, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";

export const CartSidebar = () => {
  const { isOpen, close, cart, count, subtotal, discount, updateQty, remove } = useCart();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70]">
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={close} />
      <div className="absolute right-0 top-0 h-full w-full sm:w-96 bg-card border-l border-border flex flex-col anim-slide-down">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <span className="font-display text-lg tracking-[0.18em]">YOUR BAG</span>
            <span className="text-xs text-muted-foreground">({count} items)</span>
          </div>
          <button onClick={close} className="p-2 hover:bg-secondary rounded-xl"><X className="w-5 h-5" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {count === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 rounded-2xl bg-secondary flex items-center justify-center mb-4">
                <ShoppingBag className="w-10 h-10 text-muted-foreground" />
              </div>
              <p className="text-foreground font-semibold">Your bag is empty</p>
              <p className="text-muted-foreground text-xs mt-1">Add items to get started</p>
              <button onClick={close} className="mt-6 px-6 py-2.5 bg-foreground text-background text-xs font-bold rounded-full hover:bg-primary transition-colors">CONTINUE SHOPPING</button>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 p-3 rounded-xl bg-secondary/40 border border-border/60 anim-slide-down">
                  <img src={item.img} alt={item.name} className="w-20 h-24 object-cover rounded-lg flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] text-muted-foreground tracking-wider uppercase font-semibold">{item.brand}</p>
                    <h4 className="text-xs font-semibold mt-0.5 truncate">{item.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm font-bold">₹{item.price.toLocaleString()}</span>
                      <span className="text-[10px] text-muted-foreground line-through">₹{item.mrp.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="flex items-center gap-1 bg-card border border-border rounded-lg">
                        <button onClick={() => updateQty(item.id, -1)} className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground"><Minus className="w-3 h-3" /></button>
                        <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground"><Plus className="w-3 h-3" /></button>
                      </div>
                      <button onClick={() => remove(item.id)} className="text-muted-foreground hover:text-sale transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {count > 0 && (
          <div className="border-t border-border p-6 space-y-4 bg-gradient-soft">
            <div className="space-y-2">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span className="font-semibold">₹{subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Shipping</span><span className="text-success text-xs font-bold">FREE</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">You Save</span><span className="text-success font-semibold">-₹{discount.toLocaleString()}</span></div>
              <div className="h-px bg-border my-2" />
              <div className="flex justify-between"><span className="font-semibold">Total</span><span className="font-display text-xl">₹{subtotal.toLocaleString()}</span></div>
            </div>
            <Link to="/checkout" onClick={close} className="block w-full py-3.5 bg-gradient-primary text-primary-foreground text-sm font-bold rounded-2xl shadow-elegant hover:scale-[1.02] transition-all text-center">
              PROCEED TO CHECKOUT
            </Link>
            <p className="text-center text-[10px] text-muted-foreground tracking-wider flex items-center justify-center gap-1">
              <ShieldCheck className="w-3 h-3" /> SECURE CHECKOUT • SSL ENCRYPTED
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
