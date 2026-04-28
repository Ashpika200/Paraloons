import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { TopBar, Marquee } from "@/components/AnnouncementBars";
import { Header } from "@/components/Header";
import { Footer } from "@/components/FooterArea";
import { CartSidebar } from "@/components/CartSidebar";
import { WishlistSidebar } from "@/components/WishlistSidebar";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Checkout from "./pages/Checkout.tsx";
import {
  WomenPage, MenPage, KidsPage, FootwearPage, AccessoriesPage, SalePage,
} from "./pages/CategoryPages.tsx";

const queryClient = new QueryClient();

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-background text-foreground flex flex-col">
    <TopBar />
    <Marquee />
    <Header />
    <main className="flex-1">{children}</main>
    <Footer />
    <CartSidebar />
    <WishlistSidebar />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <CartProvider>
          <WishlistProvider>
            <Routes>
              <Route path="/" element={<Layout><Index /></Layout>} />
              <Route path="/women" element={<Layout><WomenPage /></Layout>} />
              <Route path="/men" element={<Layout><MenPage /></Layout>} />
              <Route path="/kids" element={<Layout><KidsPage /></Layout>} />
              <Route path="/footwear" element={<Layout><FootwearPage /></Layout>} />
              <Route path="/accessories" element={<Layout><AccessoriesPage /></Layout>} />
              <Route path="/sale" element={<Layout><SalePage /></Layout>} />
              <Route path="/checkout" element={<Layout><Checkout /></Layout>} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </WishlistProvider>
        </CartProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
