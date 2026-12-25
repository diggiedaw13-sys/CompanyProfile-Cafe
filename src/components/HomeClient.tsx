"use client";

import React, { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import {
  formatIDR,
  getCartItemUnitPrice,
  type CartItem,
  type CartItemOptions,
  type MenuCategory,
  type MenuItem,
} from "@/data/kala";
import { Navbar } from "@/components/Navbar";
import { CategoryShowcase } from "@/components/CategoryShowcase";
import { MenuSection } from "@/components/MenuSection";
import { LocationFooter } from "@/components/LocationFooter";
import { CartDrawer } from "@/components/CartDrawer";
import { ReservationModal } from "@/components/ReservationModal";

interface HomeClientProps {
  hero: React.ReactNode;
  story: React.ReactNode;
  spaces: React.ReactNode;
}

export function HomeClient({ hero, story, spaces }: HomeClientProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Semua");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const handleAddToCart = useCallback((item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [
        ...prev,
        {
          item,
          quantity: 1,
          options: {
            temp: item.isDrink ? item.defaultTemp ?? "Ice" : "Hangatkan",
            lessSugar: false,
            oatMilk: false,
          },
        },
      ];
    });

    setRecentlyAddedId(item.id);
    setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === item.id ? null : curr));
    }, 1200);
  }, []);

  const handleUpdateQuantity = useCallback((itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const handleUpdateOptions = useCallback(
    (itemId: string, patch: Partial<CartItemOptions>) => {
      setCart((prev) =>
        prev.map((entry) =>
          entry.item.id === itemId
            ? { ...entry, options: { ...entry.options, ...patch } }
            : entry
        )
      );
    },
    []
  );

  const handleRemoveItem = useCallback((itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce(
        (sum, entry) => sum + getCartItemUnitPrice(entry) * entry.quantity,
        0
      ),
    [cart]
  );

  return (
    <div className="min-h-screen bg-espresso text-cream relative">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenReservation={() => setReservationOpen(true)}
      />

      <main>
        {hero}
        <CategoryShowcase onSelectCategory={setActiveCategory} />
        {story}
        <MenuSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onAddToCart={handleAddToCart}
          recentlyAddedId={recentlyAddedId}
          cartCount={cartCount}
          cartSubtotal={cartSubtotal}
          onOpenCart={() => setCartOpen(true)}
        />
        {spaces}
      </main>

      <LocationFooter onOpenReservation={() => setReservationOpen(true)} />

      {/* Floating Bottom Cart Pill when Cart Has Items */}
      <AnimatePresence>
        {cartCount > 0 && !cartOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-5 inset-x-4 sm:inset-x-auto sm:right-6 z-30 flex justify-center sm:justify-end pointer-events-none"
          >
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="pointer-events-auto flex items-center justify-between gap-5 w-full sm:w-auto px-5 py-3.5 rounded-full bg-caramel text-espresso font-semibold text-sm shadow-editorial hover:bg-caramel-hover transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4" />
                <span>{cartCount} Item di Keranjang</span>
              </span>
              <span className="px-3 py-0.5 rounded-full bg-espresso/15 font-bold">
                {formatIDR(cartSubtotal)}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onUpdateOptions={handleUpdateOptions}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ReservationModal
        open={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />
    </div>
  );
}
