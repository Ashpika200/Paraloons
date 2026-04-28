import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { ChevronRight, ShieldCheck, Truck, CheckCircle2, CreditCard, Wallet, Smartphone, BadgePercent, Lock, Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

type Step = "address" | "payment" | "review" | "success";

const STEPS: { id: Step; label: string }[] = [
  { id: "address", label: "Address" },
  { id: "payment", label: "Payment" },
  { id: "review", label: "Review" },
];

const Checkout = () => {
  const { cart, subtotal, discount, updateQty, remove, count } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("address");
  const [orderId, setOrderId] = useState("");

  const [addr, setAddr] = useState({
    name: "", phone: "", email: "", line1: "", city: "", state: "", pincode: "",
  });
  const [payment, setPayment] = useState<"card" | "upi" | "cod" | "wallet">("card");
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(0);

  const shipping = subtotal > 999 ? 0 : 79;
  const total = subtotal + shipping - couponApplied;

  if (count === 0 && step !== "success") {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-4xl">Your bag is empty</h1>
        <p className="text-muted-foreground mt-2 text-sm">Add a few styles before checking out.</p>
        <Link to="/" className="inline-block mt-6 px-8 py-3 bg-gradient-primary text-primary-foreground rounded-full text-sm font-bold shadow-elegant hover:scale-105 transition-transform">
          CONTINUE SHOPPING
        </Link>
      </div>
    );
  }

  const goNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === "address") setStep("payment");
    else if (step === "payment") setStep("review");
  };

  const placeOrder = () => {
    const id = "PNT" + Math.floor(Math.random() * 9_000_000 + 1_000_000);
    setOrderId(id);
    setStep("success");
    toast.success("Order placed successfully!");
  };

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "STYLE50") {
      const d = Math.round(subtotal * 0.1);
      setCouponApplied(d);
      toast.success(`Coupon applied — you saved ₹${d}!`);
    } else {
      toast.error("Invalid coupon code");
    }
  };

  if (step === "success") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center anim-fade-up">
        <div className="w-20 h-20 mx-auto rounded-full bg-success/10 flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-success" />
        </div>
        <h1 className="font-display text-4xl">Order Confirmed!</h1>
        <p className="text-muted-foreground mt-3">Thank you for shopping with Pantaloons.</p>
        <div className="mt-8 inline-block bg-card border border-border rounded-2xl px-8 py-5 shadow-card text-left">
          <p className="text-[10px] text-muted-foreground tracking-widest uppercase">Order ID</p>
          <p className="font-display text-2xl mt-1">{orderId}</p>
          <div className="h-px bg-border my-4" />
          <div className="flex justify-between text-sm gap-12">
            <span className="text-muted-foreground">Estimated delivery</span>
            <span className="font-semibold">3–5 business days</span>
          </div>
        </div>
        <div className="mt-8">
          <Link to="/" className="inline-block px-8 py-3 bg-gradient-primary text-primary-foreground rounded-full text-sm font-bold shadow-elegant hover:scale-105 transition-transform">
            CONTINUE SHOPPING
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-6">
        <Link to="/" className="hover:text-foreground">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-foreground font-semibold">Checkout</span>
      </nav>

      {/* Steps */}
      <div className="flex items-center justify-center gap-3 mb-10">
        {STEPS.map((s, i) => {
          const idx = STEPS.findIndex((x) => x.id === step);
          const active = i <= idx;
          return (
            <div key={s.id} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                active ? "bg-gradient-primary text-primary-foreground shadow-glow" : "bg-secondary text-muted-foreground"
              }`}>
                {i + 1}
              </div>
              <span className={`text-xs font-semibold ${active ? "text-foreground" : "text-muted-foreground"}`}>{s.label}</span>
              {i < STEPS.length - 1 && <div className={`w-12 h-px ${active ? "bg-primary" : "bg-border"}`} />}
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-8">
        {/* Left: forms */}
        <div className="space-y-6">
          {step === "address" && (
            <form onSubmit={goNext} className="bg-card border border-border rounded-2xl p-6 shadow-card space-y-4 anim-fade-up">
              <h2 className="font-display text-2xl">Delivery Address</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full Name" value={addr.name} onChange={(v) => setAddr({ ...addr, name: v })} />
                <Field label="Phone" type="tel" value={addr.phone} onChange={(v) => setAddr({ ...addr, phone: v })} />
              </div>
              <Field label="Email" type="email" value={addr.email} onChange={(v) => setAddr({ ...addr, email: v })} />
              <Field label="Address Line" value={addr.line1} onChange={(v) => setAddr({ ...addr, line1: v })} />
              <div className="grid sm:grid-cols-3 gap-4">
                <Field label="City" value={addr.city} onChange={(v) => setAddr({ ...addr, city: v })} />
                <Field label="State" value={addr.state} onChange={(v) => setAddr({ ...addr, state: v })} />
                <Field label="Pincode" value={addr.pincode} onChange={(v) => setAddr({ ...addr, pincode: v })} />
              </div>
              <button type="submit" className="w-full py-3.5 bg-gradient-primary text-primary-foreground rounded-2xl font-bold text-sm shadow-elegant hover:scale-[1.01] transition-transform">
                CONTINUE TO PAYMENT
              </button>
            </form>
          )}

          {step === "payment" && (
            <form onSubmit={goNext} className="bg-card border border-border rounded-2xl p-6 shadow-card space-y-4 anim-fade-up">
              <h2 className="font-display text-2xl">Payment Method</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { id: "card", label: "Credit / Debit Card", Icon: CreditCard },
                  { id: "upi", label: "UPI", Icon: Smartphone },
                  { id: "wallet", label: "Wallet (Paytm)", Icon: Wallet },
                  { id: "cod", label: "Cash on Delivery", Icon: BadgePercent },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPayment(opt.id as typeof payment)}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left ${
                      payment === opt.id ? "border-primary bg-primary/5" : "border-border hover:border-foreground/30"
                    }`}
                  >
                    <opt.Icon className={`w-5 h-5 ${payment === opt.id ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="text-sm font-semibold">{opt.label}</span>
                  </button>
                ))}
              </div>

              {payment === "card" && (
                <div className="space-y-3 pt-3 border-t border-border">
                  <Field label="Card Number" placeholder="1234 5678 9012 3456" value="" onChange={() => {}} />
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Expiry" placeholder="MM/YY" value="" onChange={() => {}} />
                    <Field label="CVV" placeholder="123" value="" onChange={() => {}} />
                  </div>
                </div>
              )}
              {payment === "upi" && (
                <div className="pt-3 border-t border-border">
                  <Field label="UPI ID" placeholder="name@bank" value="" onChange={() => {}} />
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setStep("address")} className="flex-1 py-3.5 border-2 border-border rounded-2xl font-bold text-sm hover:bg-secondary transition-colors">
                  BACK
                </button>
                <button type="submit" className="flex-[2] py-3.5 bg-gradient-primary text-primary-foreground rounded-2xl font-bold text-sm shadow-elegant hover:scale-[1.01] transition-transform">
                  REVIEW ORDER
                </button>
              </div>
            </form>
          )}

          {step === "review" && (
            <div className="bg-card border border-border rounded-2xl p-6 shadow-card anim-fade-up space-y-5">
              <h2 className="font-display text-2xl">Review Your Order</h2>

              <div>
                <h3 className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase mb-2">Shipping to</h3>
                <p className="text-sm font-semibold">{addr.name || "—"}</p>
                <p className="text-xs text-muted-foreground">{addr.line1}, {addr.city}, {addr.state} {addr.pincode}</p>
                <p className="text-xs text-muted-foreground">{addr.phone} • {addr.email}</p>
              </div>

              <div className="h-px bg-border" />

              <div>
                <h3 className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase mb-3">Items ({count})</h3>
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4 p-3 rounded-xl bg-secondary/40 border border-border/60">
                      <img src={item.img} alt={item.name} className="w-16 h-20 object-cover rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] text-muted-foreground tracking-wider uppercase font-semibold">{item.brand}</p>
                        <h4 className="text-xs font-semibold truncate">{item.name}</h4>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1 bg-card border border-border rounded-lg">
                            <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 flex items-center justify-center"><Minus className="w-3 h-3" /></button>
                            <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                            <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 flex items-center justify-center"><Plus className="w-3 h-3" /></button>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-bold">₹{(item.price * item.qty).toLocaleString()}</span>
                            <button onClick={() => remove(item.id)} className="text-muted-foreground hover:text-sale"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep("payment")} className="flex-1 py-3.5 border-2 border-border rounded-2xl font-bold text-sm hover:bg-secondary transition-colors">
                  BACK
                </button>
                <button onClick={placeOrder} className="flex-[2] py-3.5 bg-gradient-primary text-primary-foreground rounded-2xl font-bold text-sm shadow-elegant hover:scale-[1.01] transition-transform flex items-center justify-center gap-2">
                  <Lock className="w-4 h-4" /> PLACE ORDER • ₹{total.toLocaleString()}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: summary */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="bg-card border border-border rounded-2xl p-6 shadow-card space-y-3">
            <h3 className="font-display text-xl">Order Summary</h3>

            <div className="flex gap-2">
              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Coupon code (try STYLE50)"
                className="flex-1 px-3 py-2 text-xs rounded-lg bg-secondary/50 border border-border focus:outline-none focus:border-primary"
              />
              <button onClick={applyCoupon} className="px-4 py-2 text-xs font-bold rounded-lg bg-foreground text-background hover:bg-primary transition-colors">
                APPLY
              </button>
            </div>

            <div className="space-y-2 pt-2">
              <Row label={`Subtotal (${count} items)`} value={`₹${subtotal.toLocaleString()}`} />
              <Row label="Shipping" value={shipping === 0 ? "FREE" : `₹${shipping}`} valueClass={shipping === 0 ? "text-success font-bold" : ""} />
              <Row label="You Save" value={`-₹${discount.toLocaleString()}`} valueClass="text-success font-semibold" />
              {couponApplied > 0 && <Row label="Coupon (STYLE50)" value={`-₹${couponApplied.toLocaleString()}`} valueClass="text-success font-semibold" />}
              <div className="h-px bg-border my-2" />
              <div className="flex justify-between items-center">
                <span className="font-semibold">Total</span>
                <span className="font-display text-2xl">₹{total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-secondary/40 border border-border rounded-2xl p-5 space-y-3 text-xs">
            <div className="flex items-center gap-2 text-muted-foreground"><Truck className="w-4 h-4 text-primary" /> Free shipping on orders above ₹999</div>
            <div className="flex items-center gap-2 text-muted-foreground"><ShieldCheck className="w-4 h-4 text-success" /> Secure checkout with SSL encryption</div>
            <div className="flex items-center gap-2 text-muted-foreground"><BadgePercent className="w-4 h-4 text-warm" /> 30-day easy returns & exchanges</div>
          </div>
        </aside>
      </div>
    </div>
  );
};

const Field = ({ label, value, onChange, type = "text", placeholder = "" }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string;
}) => (
  <label className="block">
    <span className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">{label}</span>
    <input
      required
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="mt-1 w-full px-4 py-2.5 text-sm rounded-xl bg-secondary/40 border border-border focus:outline-none focus:border-primary focus:bg-card transition-colors"
    />
  </label>
);

const Row = ({ label, value, valueClass = "" }: { label: string; value: string; valueClass?: string }) => (
  <div className="flex justify-between text-sm">
    <span className="text-muted-foreground">{label}</span>
    <span className={valueClass || "font-semibold"}>{value}</span>
  </div>
);

export default Checkout;
