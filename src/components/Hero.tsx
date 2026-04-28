import { ArrowRight } from "lucide-react";

export const Hero = () => (
  <section className="relative overflow-hidden bg-gradient-soft" style={{ minHeight: "85vh" }}>
    <div className="absolute inset-0">
      <img
        src="https://picsum.photos/seed/pantaloons-hero-fashion-light/1920/1080.jpg"
        alt="Pantaloons fashion sale"
        className="w-full h-full object-cover opacity-30"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
    </div>

    <div className="absolute left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent scan-line" />

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center" style={{ minHeight: "85vh" }}>
      <div className="max-w-2xl py-20">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sale/10 border border-sale/30 text-sale text-[10px] font-bold tracking-[0.2em] uppercase mb-6 anim-fade-up">
          <span className="w-1.5 h-1.5 rounded-full bg-sale animate-pulse" />
          END OF SEASON SALE
        </span>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight anim-fade-up delay-100">
          FLAT
          <br />
          <span className="gradient-text-warm font-medium">50% OFF</span>
        </h1>
        <p className="mt-6 text-muted-foreground text-base sm:text-lg max-w-lg leading-relaxed anim-fade-up delay-200">
          Discover the latest trends in fashion. From ethnic wear to western styles — your perfect look awaits.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 anim-fade-up delay-300">
          <a
            href="#products"
            className="group inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-primary text-primary-foreground text-sm font-bold rounded-full shadow-elegant hover:scale-105 transition-all"
          >
            SHOP NOW
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-foreground/15 text-foreground text-sm font-bold rounded-full hover:border-foreground/40 hover:bg-secondary transition-all"
          >
            VIEW LOOKBOOK
          </a>
        </div>
        <div className="mt-12 flex items-center gap-8 anim-fade-up delay-400">
          {[
            { v: "2M+", l: "Happy Customers" },
            { v: "500+", l: "Stores India" },
            { v: "10K+", l: "Styles" },
          ].map((s, i) => (
            <div key={s.v} className="flex items-center gap-8">
              <div>
                <div className="font-display text-3xl font-medium gradient-text">{s.v}</div>
                <div className="text-[10px] text-muted-foreground tracking-wider uppercase mt-1">{s.l}</div>
              </div>
              {i < 2 && <div className="w-px h-10 bg-border" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
