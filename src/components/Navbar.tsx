"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/kala";
import { KalaLogoMark } from "./BrandSvg";
import { PillButton } from "./PillButton";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

export function Navbar({
  cartCount,
  onOpenCart,
  onOpenReservation,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-espresso/85 backdrop-blur-md border-b border-[rgba(244,239,234,0.10)] py-3"
            : "bg-gradient-to-b from-espresso/90 via-espresso/50 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <a
            href="#beranda"
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label="Kala Roastery Beranda"
          >
            <KalaLogoMark className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl tracking-[0.22em] font-medium text-cream">
                KALA
              </span>
              <span className="text-[10px] tracking-[0.34em] text-taupe uppercase mt-1">
                Roastery
              </span>
            </div>
          </a>

          {/* Center: Desktop Nav */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-taupe hover:text-cream transition-colors duration-200 tracking-wide relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-caramel after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Cart + Reservation CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Buka keranjang pesanan (${cartCount} item)`}
              className="relative w-11 h-11 rounded-full bg-espresso-surface/90 border border-[rgba(244,239,234,0.14)] flex items-center justify-center text-cream hover:border-caramel/70 hover:text-caramel transition-all duration-200"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              <AnimatePresence mode="popLayout">
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-caramel text-espresso text-[11px] font-bold flex items-center justify-center shadow-md"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <div className="hidden sm:block">
              <PillButton
                onClick={onOpenReservation}
                variant="subtle"
                size="md"
                icon="up-right"
              >
                Reservasi Meja
              </PillButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu navigasi"
              className="lg:hidden w-11 h-11 rounded-full bg-espresso-surface/90 border border-[rgba(244,239,234,0.14)] flex items-center justify-center text-cream hover:border-caramel/60 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[84%] max-w-xs bg-espresso border-l border-[rgba(244,239,234,0.10)] flex flex-col justify-between p-6 lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[rgba(244,239,234,0.10)]">
                  <div className="flex items-center gap-2.5">
                    <KalaLogoMark className="w-8 h-8" />
                    <span className="font-serif text-lg tracking-[0.22em] text-cream">
                      KALA
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Tutup menu"
                    className="w-9 h-9 rounded-full bg-espresso-surface border border-[rgba(244,239,234,0.12)] flex items-center justify-center text-taupe hover:text-cream"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="flex flex-col gap-1 mt-6">
                  {NAV_ITEMS.map((item, idx) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="group flex items-center justify-between py-3.5 border-b border-[rgba(244,239,234,0.06)] text-cream/90 hover:text-caramel transition-colors"
                    >
                      <span className="font-serif text-xl">{item.label}</span>
                      <span className="text-xs font-mono text-taupe group-hover:text-caramel">
                        0{idx + 1}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-4 pt-6 border-t border-[rgba(244,239,234,0.10)]">
                <PillButton
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenReservation();
                  }}
                  variant="primary"
                  className="w-full"
                >
                  Reservasi Meja
                </PillButton>
                <p className="text-xs text-taupe text-center">
                  Jl. Progo No. 28, Bandung · 07.00 – 22.00 WIB
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
