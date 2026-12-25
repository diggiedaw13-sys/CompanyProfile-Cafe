"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Flame,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Snowflake,
  Trash2,
  X,
} from "lucide-react";
import {
  buildWhatsAppOrderUrl,
  formatIDR,
  getCartItemUnitPrice,
  type CartItem,
  type CartItemOptions,
} from "@/data/kala";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onUpdateOptions: (
    itemId: string,
    patch: Partial<CartItemOptions>
  ) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQuantity,
  onUpdateOptions,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const subtotal = items.reduce(
    (sum, entry) => sum + getCartItemUnitPrice(entry) * entry.quantity,
    0
  );

  const totalCount = items.reduce((sum, entry) => sum + entry.quantity, 0);
  const whatsappUrl = buildWhatsAppOrderUrl(items, customerName, notes);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            role="dialog"
            aria-modal="true"
            aria-label="Keranjang Pesanan Kala Roastery"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#1B1613] border-l border-[rgba(244,239,234,0.12)] flex flex-col shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="px-6 py-5 border-b border-[rgba(244,239,234,0.10)] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-caramel/15 border border-caramel/30 flex items-center justify-center text-caramel">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-cream font-medium">
                    Pesanan Anda
                  </h2>
                  <p className="text-xs text-taupe">
                    {totalCount > 0
                      ? `${totalCount} item siap dipesan`
                      : "Keranjang masih kosong"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs text-taupe hover:text-cream px-2.5 py-1 rounded-full hover:bg-espresso-surface transition-colors"
                  >
                    Hapus Semua
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup keranjang"
                  className="w-9 h-9 rounded-full bg-espresso-surface border border-[rgba(244,239,234,0.12)] flex items-center justify-center text-taupe hover:text-cream transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-espresso-surface border border-[rgba(244,239,234,0.10)] flex items-center justify-center text-taupe mb-4">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <p className="font-serif text-xl text-cream">
                    Belum Ada Sajian Dipilih
                  </p>
                  <p className="mt-2 text-sm text-taupe max-w-xs">
                    Tambahkan kopi single origin atau artisan pastry dari menu
                    untuk langsung memesan via WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      document
                        .getElementById("menu")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-6 px-5 py-2.5 rounded-full bg-caramel text-espresso text-sm font-semibold hover:bg-caramel-hover transition-colors"
                  >
                    Jelajahi Menu
                  </button>
                </div>
              ) : (
                <>
                  {/* Item Cards */}
                  <div className="space-y-4">
                    {items.map((entry) => {
                      const unitPrice = getCartItemUnitPrice(entry);
                      const lineTotal = unitPrice * entry.quantity;

                      return (
                        <div
                          key={entry.item.id}
                          className="p-4 rounded-xl bg-espresso-surface border border-[rgba(244,239,234,0.10)] space-y-3.5"
                        >
                          <div className="flex gap-3.5">
                            <Image
                              src={entry.item.image}
                              alt={entry.item.name}
                              width={64}
                              height={64}
                              sizes="64px"
                              quality={75}
                              className="w-16 h-16 rounded-lg object-cover shrink-0 border border-[rgba(244,239,234,0.10)]"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="font-serif text-base text-cream leading-snug">
                                  {entry.item.name}
                                </h3>
                                <button
                                  type="button"
                                  onClick={() => onRemoveItem(entry.item.id)}
                                  aria-label={`Hapus ${entry.item.name}`}
                                  className="text-taupe/70 hover:text-red-400 transition-colors p-0.5"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <p className="text-xs text-caramel font-medium mt-1">
                                {formatIDR(lineTotal)}
                              </p>

                              {/* Quantity Stepper */}
                              <div className="mt-2.5 flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateQuantity(entry.item.id, -1)
                                  }
                                  aria-label="Kurangi jumlah"
                                  className="w-7 h-7 rounded-full bg-espresso border border-[rgba(244,239,234,0.14)] flex items-center justify-center text-cream hover:border-caramel/60 transition-colors"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="w-6 text-center text-sm font-medium text-cream">
                                  {entry.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateQuantity(entry.item.id, 1)
                                  }
                                  aria-label="Tambah jumlah"
                                  className="w-7 h-7 rounded-full bg-espresso border border-[rgba(244,239,234,0.14)] flex items-center justify-center text-cream hover:border-caramel/60 transition-colors"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Quick Options */}
                          <div className="pt-3 border-t border-[rgba(244,239,234,0.08)] flex flex-wrap gap-1.5">
                            {entry.item.isDrink ? (
                              <>
                                {/* Ice / Hot Toggle */}
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateOptions(entry.item.id, {
                                      temp:
                                        entry.options.temp === "Ice"
                                          ? "Hot"
                                          : "Ice",
                                    })
                                  }
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                                    entry.options.temp === "Ice"
                                      ? "bg-sky-500/15 text-sky-200 border-sky-400/35"
                                      : "bg-amber-500/15 text-amber-200 border-amber-400/35"
                                  }`}
                                >
                                  {entry.options.temp === "Ice" ? (
                                    <Snowflake className="w-3 h-3" />
                                  ) : (
                                    <Flame className="w-3 h-3" />
                                  )}
                                  <span>
                                    {entry.options.temp === "Ice"
                                      ? "Ice"
                                      : "Hot"}
                                  </span>
                                </button>

                                {/* Less Sugar */}
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateOptions(entry.item.id, {
                                      lessSugar: !entry.options.lessSugar,
                                    })
                                  }
                                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                                    entry.options.lessSugar
                                      ? "bg-caramel/20 text-caramel border-caramel/50"
                                      : "bg-espresso text-taupe border-[rgba(244,239,234,0.12)] hover:text-cream"
                                  }`}
                                >
                                  Less Sugar
                                </button>

                                {/* Oat Milk +8k */}
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateOptions(entry.item.id, {
                                      oatMilk: !entry.options.oatMilk,
                                    })
                                  }
                                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                                    entry.options.oatMilk
                                      ? "bg-caramel/20 text-caramel border-caramel/50"
                                      : "bg-espresso text-taupe border-[rgba(244,239,234,0.12)] hover:text-cream"
                                  }`}
                                >
                                  Oat Milk +8k
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateOptions(entry.item.id, {
                                    temp:
                                      entry.options.temp === "Hangatkan"
                                        ? "Hot"
                                        : "Hangatkan",
                                  })
                                }
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                                  entry.options.temp === "Hangatkan"
                                    ? "bg-caramel/20 text-caramel border-caramel/50"
                                    : "bg-espresso text-taupe border-[rgba(244,239,234,0.12)] hover:text-cream"
                                }`}
                              >
                                <Flame className="w-3 h-3" />
                                <span>Hangatkan di Oven</span>
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Customer Name & Custom Notes */}
                  <div className="space-y-3 pt-2">
                    <div>
                      <label
                        htmlFor="cart-customer-name"
                        className="block text-xs text-taupe mb-1.5"
                      >
                        Nama Pemesan (Opsional)
                      </label>
                      <input
                        id="cart-customer-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Misal: Nadya / Meja 4"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-espresso border border-[rgba(244,239,234,0.12)] text-sm text-cream placeholder:text-taupe/50 focus:outline-none focus:border-caramel"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="cart-notes"
                        className="block text-xs text-taupe mb-1.5"
                      >
                        Catatan Tambahan
                      </label>
                      <textarea
                        id="cart-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Pisah es batu, ambil jam 10.00, atau request tanpa sedotan..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-espresso border border-[rgba(244,239,234,0.12)] text-sm text-cream placeholder:text-taupe/50 focus:outline-none focus:border-caramel resize-none"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer / Checkout */}
            {items.length > 0 && (
              <div className="p-6 border-t border-[rgba(244,239,234,0.10)] bg-espresso space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-taupe">Subtotal Estimasi</span>
                  <span className="font-serif text-2xl text-cream font-medium">
                    {formatIDR(subtotal)}
                  </span>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-caramel hover:bg-caramel-hover text-espresso font-semibold text-sm transition-all duration-200 shadow-caramel-glow"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Pesan via WhatsApp</span>
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
