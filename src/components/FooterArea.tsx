import { useState } from "react";
import { Mail, Instagram, Facebook, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

export const Newsletter = () => {
  const [email, setEmail] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Subscribed! Check your inbox for a welcome offer.");
    setEmail("");
  };
  return (
    <section className="py-24 border-t border-border/60 relative overflow-hidden bg-gradient-soft">
      <div className="absolute inset-0 bg-gradient-bar opacity-50" />
      <div className="relative max-w-2xl mx-auto px-4 text-center">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-primary shadow-glow flex items-center justify-center mb-6">
          <Mail className="w-7 h-7 text-primary-foreground" />
        </div>
        <h2 className="font-display text-3xl sm:text-4xl">STAY IN <span className="gradient-text">STYLE</span></h2>
        <p className="mt-4 text-muted-foreground text-sm">Subscribe to get exclusive offers, early access to new collections, and style tips delivered to your inbox.</p>
        <form onSubmit={submit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 bg-card border border-border rounded-2xl py-3 px-5 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors shadow-sm"
          />
          <button type="submit" className="px-8 py-3 bg-gradient-primary text-primary-foreground text-sm font-bold rounded-2xl shadow-elegant hover:scale-105 transition-all whitespace-nowrap">
            SUBSCRIBE
          </button>
        </form>
        <p className="mt-4 text-[10px] text-muted-foreground tracking-wider">NO SPAM • UNSUBSCRIBE ANYTIME • WE RESPECT YOUR PRIVACY</p>
      </div>
    </section>
  );
};

export const Footer = () => (
  <footer className="border-t border-border bg-secondary/40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
              <span className="font-display text-primary-foreground font-semibold text-sm">P</span>
            </div>
            <span className="font-display text-lg tracking-[0.18em]">PANTALOONS</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed mb-6">India's most loved fashion destination since 1997.</p>
          <div className="flex gap-2">
            {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-lg bg-card border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
        {[
          { title: "Shop", links: ["Women","Men","Kids","Footwear","Accessories","Sale"] },
          { title: "Help", links: ["Track Order","Returns & Exchanges","Shipping Info","Size Guide","FAQs","Contact Us"] },
          { title: "Company", links: ["About Us","Careers","Store Locator","Blog","Press"] },
          { title: "Legal", links: ["Privacy Policy","Terms of Use","Cookie Policy","Grievance Officer"] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase mb-4">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map((l) => {
                const shopHref = col.title === "Shop" ? `/${l.toLowerCase()}` : "#";
                return (
                  <li key={l}>
                    {col.title === "Shop" ? (
                      <Link to={shopHref} className={`text-xs transition-colors hover:text-primary ${l === "Sale" ? "text-sale" : "text-foreground/80"}`}>{l}</Link>
                    ) : (
                      <a href="#" className={`text-xs transition-colors hover:text-primary ${l === "Sale" ? "text-sale" : "text-foreground/80"}`}>{l}</a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-border">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="text-[10px] text-muted-foreground tracking-wider uppercase font-semibold">We Accept:</span>
            <div className="flex gap-2 flex-wrap">
              {["VISA","MASTERCARD","UPI","PAYTM","COD"].map((p) => (
                <div key={p} className="px-3 py-1.5 rounded-md bg-card border border-border text-[10px] font-bold text-foreground/70">{p}</div>
              ))}
            </div>
          </div>
          <p className="text-[11px] text-muted-foreground">© 2024 Pantaloons Fashion & Retail Limited. All rights reserved.</p>
        </div>
      </div>
    </div>
  </footer>
);
