import { createContext, useContext, useState, ReactNode } from "react";
import type { Product } from "@/data/products";
import { toast } from "sonner";

type WishlistCtx = {
  items: Product[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (p: Product) => void;
  remove: (id: number) => void;
  isInWishlist: (id: number) => boolean;
  count: number;
};

const Ctx = createContext<WishlistCtx | null>(null);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<Product[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const add = (p: Product) => {
    setItems((prev) => {
      if (prev.find((i) => i.id === p.id)) {
        toast.info(`${p.name} is already in your wishlist`);
        return prev;
      }
      toast.success(`${p.name} added to wishlist`);
      return [...prev, p];
    });
  };

  const remove = (id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast.info("Item removed from wishlist");
  };

  const isInWishlist = (id: number) => items.some((i) => i.id === id);

  return (
    <Ctx.Provider
      value={{
        items,
        isOpen,
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
        toggle: () => setIsOpen((o) => !o),
        add,
        remove,
        isInWishlist,
        count: items.length,
      }}
    >
      {children}
    </Ctx.Provider>
  );
};

export const useWishlist = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useWishlist must be used inside WishlistProvider");
  return ctx;
};
