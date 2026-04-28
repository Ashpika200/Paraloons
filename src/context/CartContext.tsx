import { createContext, useContext, useState, ReactNode } from "react";
import type { Product } from "@/data/products";
import { toast } from "sonner";

export type CartItem = Product & { qty: number };

type CartCtx = {
  cart: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (p: Product) => void;
  remove: (id: number) => void;
  updateQty: (id: number, delta: number) => void;
  count: number;
  subtotal: number;
  discount: number;
};

const Ctx = createContext<CartCtx | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const add = (p: Product) => {
    setCart((c) => {
      const ex = c.find((i) => i.id === p.id);
      if (ex) return c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { ...p, qty: 1 }];
    });
    toast.success(`${p.name} added to bag`);
  };

  const remove = (id: number) => setCart((c) => c.filter((i) => i.id !== id));

  const updateQty = (id: number, delta: number) =>
    setCart((c) =>
      c
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );

  const count = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = cart.reduce((s, i) => s + (i.mrp - i.price) * i.qty, 0);

  return (
    <Ctx.Provider
      value={{
        cart,
        isOpen,
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
        toggle: () => setIsOpen((o) => !o),
        add,
        remove,
        updateQty,
        count,
        subtotal,
        discount,
      }}
    >
      {children}
    </Ctx.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
};
