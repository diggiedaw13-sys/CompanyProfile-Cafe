"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, type Variants } from "framer-motion";
import { Check, Plus, ShoppingBag } from "lucide-react";
import {
  formatIDR,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from "@/data/kala";

interface MenuSectionProps {
  activeCategory: MenuCategory;
  onCategoryChange: (cat: MenuCategory) => void;
  onAddToCart: (item: MenuItem) => void;
  recentlyAddedId: string | null;
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const gridVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction * 20,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.38,
      ease: EDITORIAL_EASE,
      staggerChildren: 0.055,
      delayChildren: 0.03,
    },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -16,
    transition: {
      duration: 0.18,
      ease: [0.4, 0, 1, 1],
    },
  }),
};

const cardVariants: Variants = {
  enter: {
    opacity: 0,
    y: 14,
    scale: 0.97,
  },
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.44,
      ease: EDITORIAL_EASE,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    transition: {
      duration: 0.16,
      ease: [0.4, 0, 1, 1],
    },
  },
};

export function MenuSection({
  activeCategory,
  onCategoryChange,
  onAddToCart,
  recentlyAddedId,
  cartCount,
  cartSubtotal,
  onOpenCart,
}: MenuSectionProps) {
  const [prevCategory, setPrevCategory] = useState<MenuCategory>(activeCategory);
  const [direction, setDirection] = useState<number>(1);
  const [containerHeight, setContainerHeight] = useState<number | "auto">("auto");
  const gridMeasureRef = useRef<HTMLDivElement | null>(null);

  if (activeCategory !== prevCategory) {
    const prevIdx = MENU_CATEGORIES.indexOf(prevCategory);
    const nextIdx = MENU_CATEGORIES.indexOf(activeCategory);
    setDirection(nextIdx >= prevIdx ? 1 : -1);
    setPrevCategory(activeCategory);
  }

  useEffect(() => {
    const el = gridMeasureRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextHeight = Math.ceil(entry.contentRect.height);
      if (nextHeight > 0) {
        setContainerHeight(nextHeight);
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filteredItems =
    activeCategory === "Semua"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-caramel mb-3">
              Menu Signature
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-cream leading-[1.12] font-medium">
              Kurasi Rasa{" "}
              <span className="italic font-normal text-cream/90">Harian</span>
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <p className="text-sm text-taupe max-w-md lg:text-right">
              Pilih menu favorit Anda, sesuaikan suhu atau oat milk di
              keranjang, lalu kirim pesanan langsung via WhatsApp tanpa antre.
            </p>
            {cartCount > 0 && (
              <button
                type="button"
                onClick={onOpenCart}
                className="inline-flex items-center gap-2 text-xs font-medium text-caramel hover:text-cream transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>
                  Lihat Keranjang ({cartCount} item · {formatIDR(cartSubtotal)})
                </span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <LayoutGroup id="menu-category-tabs">
          <div
            role="tablist"
            aria-label="Filter kategori menu"
            className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 sm:mb-10 scrollbar-none"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => {
                    if (category !== activeCategory) {
                      onCategoryChange(category);
                    }
                  }}
                  className={`relative px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-300 border ${
                    isActive
                      ? "text-espresso border-transparent"
                      : "text-taupe hover:text-cream border-[rgba(244,239,234,0.12)] bg-espresso-surface/50 hover:border-[rgba(244,239,234,0.24)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeMenuTab"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 30,
                        mass: 0.8,
                      }}
                      className="absolute inset-0 rounded-full bg-caramel shadow-[0_6px_24px_-6px_rgba(212,155,106,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        {/* Smooth Height-Animated Menu Cards Grid */}
        <motion.div
          animate={{ height: containerHeight }}
          transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
          className="overflow-x-clip overflow-y-hidden"
        >
          <div ref={gridMeasureRef} className="py-1">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={activeCategory}
                custom={direction}
                variants={gridVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
              >
                {filteredItems.map((item) => {
                  const justAdded = recentlyAddedId === item.id;
                  return (
                    <motion.article
                      key={item.id}
                      variants={cardVariants}
                      className="group flex flex-col justify-between rounded-xl overflow-hidden bg-espresso-surface border border-[rgba(244,239,234,0.10)] hover:border-caramel/40 transition-colors duration-300 shadow-lg/20 will-change-transform"
                    >
                      <div>
                        {/* Photo Thumbnail */}
                        <div className="relative aspect-[4/3] overflow-hidden bg-espresso">
                          <Image
                            src={item.image}
                            alt={`${item.name} — ${item.notes} di Kala Roastery Bandung`}
                            width={800}
                            height={600}
                            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 290px"
                            quality={80}
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-espresso-surface/80 via-transparent to-transparent" />

                          {/* Optional Badge */}
                          {item.badge && (
                            <span
                              className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur-md border ${
                                item.badge === "Best Seller"
                                  ? "bg-caramel/90 text-espresso border-caramel"
                                  : "bg-espresso/80 text-cream border-[rgba(244,239,234,0.18)]"
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}

                          <span className="absolute bottom-2.5 right-3 text-[10px] uppercase tracking-[0.18em] text-cream/80 bg-espresso/70 backdrop-blur-sm px-2 py-0.5 rounded-full">
                            {item.category}
                          </span>
                        </div>

                        {/* Content */}
                        <div className="p-5 pb-4">
                          <h3 className="font-serif text-lg sm:text-xl text-cream font-medium leading-snug group-hover:text-caramel transition-colors duration-200">
                            {item.name}
                          </h3>
                          <p className="mt-2 text-xs sm:text-[13px] text-taupe leading-relaxed">
                            {item.notes}
                          </p>
                        </div>
                      </div>

                      {/* Price & Add Button */}
                      <div className="px-5 pb-5 pt-3 flex items-center justify-between gap-3 border-t border-[rgba(244,239,234,0.07)]">
                        <span className="font-sans text-base font-semibold text-cream tracking-tight">
                          {formatIDR(item.price)}
                        </span>

                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                            justAdded
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                              : "bg-caramel/15 text-caramel border border-caramel/40 hover:bg-caramel hover:text-espresso"
                          }`}
                        >
                          {justAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Ditambahkan</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Tambah</span>
                            </>
                          )}
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
