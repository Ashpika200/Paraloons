import { useState } from "react";
import { Search, User, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { toast } from "sonner";

type NavItem = {
  label: string;
  to: string;
  sale?: boolean;
  mega?: Record<string, string[]>;
};

const NAV: NavItem[] = [
  { label: "WOMEN", to: "/women", mega: { Topwear: ["Kurtas & Suits","Tops & T-Shirts","Shirts","Jumpsuits"], Bottomwear: ["Jeans","Trousers","Palazzos","Skirts"], Dresses: ["Maxi","Midi","Casual","Party"] } },
  { label: "MEN", to: "/men", mega: { Topwear: ["T-Shirts","Shirts","Polo","Sweatshirts"], Bottomwear: ["Jeans","Trousers","Shorts","Joggers"], Ethnic: ["Kurtas","Sherwanis","Nehru Jackets","Dhotis"] } },
  { label: "KIDS", to: "/kids" },
  { label: "FOOTWEAR", to: "/footwear" },
  { label: "ACCESSORIES", to: "/accessories" },
  { label: "SALE", to: "/sale", sale: true },
];

export const Header = () => {
  const { count, toggle } = useCart();
  const { count: wishlistCount, toggle: toggleWishlist } = useWishlist();
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 glass-light border-b border-border/60 transition-all">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
                <span className="font-display text-primary-foreground font-semibold text-base">P</span>
              </div>
              <span className="font-display text-xl tracking-[0.18em] text-foreground">PANTALOONS</span>
            </Link>

            <div className="hidden lg:flex items-center gap-8">
              {NAV.map((n) => (
                <div key={n.label} className="group relative">
                  <Link
                    to={n.to}
                    className={`relative text-[13px] font-semibold tracking-wide transition-colors ${
                      n.sale ? "text-sale hover:text-sale/80" : "text-foreground/80 hover:text-foreground"
                    }`}
                  >
                    {n.label}
                    <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-300" />
                  </Link>
                  {"mega" in n && n.mega && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[600px] hidden group-hover:block anim-slide-down">
                      <div className="bg-card rounded-2xl border border-border shadow-elegant p-6 grid grid-cols-3 gap-6">
                        {Object.entries(n.mega).map(([k, items], i) => (
                          <div key={k}>
                            <h4 className={`text-[10px] font-bold tracking-widest mb-3 ${i===0?'text-primary':i===1?'text-accent':'text-success'}`}>{k.toUpperCase()}</h4>
                            <ul className="space-y-2">
                              {items.map((it) => (
                                <li key={it}><a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{it}</a></li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button onClick={() => setSearch((s) => !s)} className="p-2.5 rounded-xl bg-secondary/60 hover:bg-secondary transition-colors">
                <Search className="w-5 h-5 text-foreground/70" />
              </button>
              <button 
                onClick={() => setShowLogin(true)} 
                className="p-2.5 rounded-xl hover:bg-secondary/60 transition-colors hidden md:block relative"
              >
                <User className="w-5 h-5 text-foreground/70" />
              </button>
              <button 
                onClick={toggleWishlist} 
                className="p-2.5 rounded-xl hover:bg-secondary/60 transition-colors hidden md:block relative"
              >
                <Heart className="w-5 h-5 text-foreground/70" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-sale rounded-full text-[9px] font-bold flex items-center justify-center text-primary-foreground">
                    {wishlistCount}
                  </span>
                )}
              </button>
              <button onClick={toggle} className="p-2.5 rounded-xl hover:bg-secondary/60 transition-colors relative">
                <ShoppingBag className="w-5 h-5 text-foreground/70" />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 bg-gradient-primary rounded-full text-[10px] font-bold flex items-center justify-center text-primary-foreground pulse-glow">
                    {count}
                  </span>
                )}
              </button>
              <button onClick={() => setMobile(true)} className="p-2.5 rounded-xl hover:bg-secondary transition-colors lg:hidden">
                <Menu className="w-5 h-5 text-foreground/70" />
              </button>
            </div>
          </div>

          {search && (
            <div className="border-t border-border anim-slide-down">
              <div className="py-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input type="text" placeholder="Search for products, brands, categories..." className="w-full bg-secondary/60 border border-border rounded-2xl py-3 pl-12 pr-12 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors" autoFocus />
                  <button onClick={() => setSearch(false)} className="absolute right-4 top-1/2 -translate-y-1/2">
                    <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                  </button>
                </div>
                <div className="mt-3 flex gap-2 flex-wrap items-center">
                  <span className="text-[10px] text-muted-foreground tracking-wider uppercase font-semibold">Trending:</span>
                  {["Summer Dresses","Slim Fit Jeans","Oversized Tees","Ethnic Wear"].map((t)=>(
                    <a key={t} href="#" className="text-xs px-3 py-1 rounded-full bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-all">{t}</a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Mobile menu */}
      {mobile && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={() => setMobile(false)} />
          <div className="absolute right-0 top-0 h-full w-80 bg-card border-l border-border overflow-y-auto anim-slide-down">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-lg tracking-[0.18em]">MENU</span>
                <button onClick={() => setMobile(false)} className="p-2 hover:bg-secondary rounded-xl"><X className="w-5 h-5"/></button>
              </div>
              <div className="space-y-1">
                {NAV.map((n) => (
                  <Link key={n.label} to={n.to} onClick={() => setMobile(false)} className={`block py-3 px-4 text-sm font-semibold rounded-xl transition-colors ${n.sale ? "text-sale hover:bg-sale/5" : "text-foreground hover:bg-secondary"}`}>
                    {n.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={() => setShowLogin(false)} />
          <div className="relative bg-card rounded-2xl border border-border shadow-elegant p-8 w-full max-w-md mx-4 anim-fade-up">
            <button 
              onClick={() => setShowLogin(false)} 
              className="absolute right-4 top-4 p-2 hover:bg-secondary rounded-xl"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center mb-6">
              <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow mb-4">
                <User className="w-6 h-6 text-primary-foreground" />
              </div>
              <h2 className="font-display text-2xl">Welcome Back</h2>
              <p className="text-muted-foreground text-sm mt-1">Sign in to access your account</p>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); toast.success("Logged in successfully!"); setShowLogin(false); }} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">Email</label>
                <input 
                  type="email" 
                  placeholder="your@email.com"
                  className="mt-1 w-full px-4 py-3 rounded-xl bg-secondary/40 border border-border focus:outline-none focus:border-primary transition-colors"
                  required
                />
              </div>
              <div>
                <label className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="mt-1 w-full px-4 py-3 rounded-xl bg-secondary/40 border border-border focus:outline-none focus:border-primary transition-colors"
                  required
                />
              </div>
              <button 
                type="submit" 
                className="w-full py-3.5 bg-gradient-primary text-primary-foreground text-sm font-bold rounded-xl shadow-elegant hover:scale-[1.02] transition-transform"
              >
                SIGN IN
              </button>
            </form>
            <div className="mt-6 text-center">
              <p className="text-xs text-muted-foreground">Don't have an account? <a href="#" className="text-primary font-semibold hover:underline">Create one</a></p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
