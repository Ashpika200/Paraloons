import { Truck, RotateCcw, MapPin, HelpCircle } from "lucide-react";

export const TopBar = () => (
  <div className="bg-gradient-bar border-b border-border/60">
    <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between text-[11px]">
      <div className="flex items-center gap-4 text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Truck className="w-3 h-3" /> Free Shipping on orders above ₹999
        </span>
        <span className="hidden md:inline text-border">|</span>
        <span className="hidden md:flex items-center gap-1.5">
          <RotateCcw className="w-3 h-3" /> 30-Day Easy Returns
        </span>
      </div>
      <div className="flex items-center gap-4 text-muted-foreground">
        <a href="#" className="hover:text-foreground transition-colors flex items-center gap-1"><MapPin className="w-3 h-3"/> Store Locator</a>
        <span className="text-border">|</span>
        <a href="#" className="hover:text-foreground transition-colors flex items-center gap-1"><HelpCircle className="w-3 h-3"/> Help</a>
      </div>
    </div>
  </div>
);

export const Marquee = () => {
  const messages = [
    { text: "🔥 FLAT 50% OFF — END OF SEASON SALE LIVE", color: "text-primary" },
    { text: "✨ USE CODE: STYLE50 FOR EXTRA 10% OFF", color: "text-accent" },
    { text: "💰 PAY WITH PAYTM & GET 15% CASHBACK", color: "text-success" },
    { text: "🎯 NEW ARRIVALS — TRENDING STYLES JUST DROPPED", color: "text-warm" },
  ];
  const loop = [...messages, ...messages];
  return (
    <div className="bg-secondary/60 border-b border-border/60 overflow-hidden">
      <div className="flex whitespace-nowrap marquee-track">
        {loop.map((m, i) => (
          <span key={i} className={`px-8 py-1.5 text-[11px] font-semibold tracking-wide ${m.color}`}>
            {m.text}
          </span>
        ))}
      </div>
    </div>
  );
};
