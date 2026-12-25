"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_SHOWCASE, type MenuCategory } from "@/data/kala";

interface CategoryShowcaseProps {
  onSelectCategory: (category: MenuCategory) => void;
}

export function CategoryShowcase({ onSelectCategory }: CategoryShowcaseProps) {
  // Column 02 (Manual Brew) active by default on desktop
  const [activeId, setActiveId] = useState<string>("02");

  const handleChoose = (category: MenuCategory) => {
    onSelectCategory(category);
    const menuEl = document.getElementById("menu");
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="kategori" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-16"
        >
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.26em] text-caramel mb-3">
              Sajian Kami
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-cream leading-[1.12] font-medium">
              Racikan Terbaik Untuk{" "}
              <span className="italic font-normal text-cream/90">
                Setiap Momen
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm sm:text-base text-taupe leading-relaxed">
              Dari ekstraksi espresso bertubuh penuh hingga seduhan manual yang
              jernih, setiap kategori dikurasi untuk menemani pagi produktif
              maupun sore yang santai.
            </p>
          </div>
        </motion.div>

        {/* 4-Column Interactive Numbered Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="rounded-xl overflow-hidden border border-[rgba(244,239,234,0.10)] bg-espresso-surface/40"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[rgba(244,239,234,0.10)]">
            {CATEGORY_SHOWCASE.map((cat) => {
              const isActive = activeId === cat.id;

              return (
                <div
                  key={cat.id}
                  onMouseEnter={() => setActiveId(cat.id)}
                  onClick={() => setActiveId(cat.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(cat.id);
                    }
                  }}
                  aria-expanded={isActive}
                  className={`group relative min-h-[340px] sm:min-h-[430px] lg:min-h-[490px] p-7 sm:p-8 flex flex-col justify-between overflow-hidden cursor-pointer transition-colors duration-500 border-b sm:border-b-0 sm:odd:border-r lg:odd:border-r-0 border-[rgba(244,239,234,0.10)] lg:border-b-0 ${
                    isActive ? "bg-espresso-surface" : "bg-espresso/60"
                  }`}
                >
                  {/* Top Caramel Accent Bar when Active */}
                  <div
                    className={`absolute top-0 inset-x-0 h-[2px] bg-caramel transition-transform duration-500 origin-left z-20 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />

                  {/* Crossfading Background Photo */}
                  <div
                    className={`absolute inset-0 z-0 transition-all duration-700 ease-out ${
                      isActive
                        ? "opacity-100 scale-105"
                        : "opacity-0 scale-100"
                    }`}
                    aria-hidden="true"
                  >
                    <Image
                      src={cat.image}
                      alt=""
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 310px"
                      quality={78}
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161210] via-[#161210]/70 to-[#161210]/45" />
                  </div>

                  {/* Top: Large Editorial Number */}
                  <div className="relative z-10 flex items-start justify-between">
                    <span
                      className={`font-serif text-5xl sm:text-6xl leading-none transition-colors duration-400 ${
                        isActive ? "text-caramel" : "text-cream/20"
                      }`}
                    >
                      {cat.id}
                    </span>
                    <span
                      className={`text-[10px] uppercase tracking-[0.22em] px-2.5 py-1 rounded-full border transition-all duration-300 ${
                        isActive
                          ? "border-caramel/40 bg-espresso/60 text-caramel opacity-100"
                          : "border-transparent text-taupe/60 opacity-0 sm:opacity-60"
                      }`}
                    >
                      Pilihan
                    </span>
                  </div>

                  {/* Bottom: Title, Description, CTA */}
                  <div className="relative z-10 mt-12">
                    <h3
                      className={`font-serif text-2xl sm:text-[1.65rem] leading-snug transition-colors duration-300 ${
                        isActive ? "text-cream" : "text-cream/85"
                      }`}
                    >
                      {cat.title}
                    </h3>

                    <p
                      className={`mt-3 text-sm leading-relaxed transition-colors duration-300 ${
                        isActive ? "text-cream/80" : "text-taupe"
                      }`}
                    >
                      {cat.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-[rgba(244,239,234,0.12)]">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleChoose(cat.menuFilter);
                        }}
                        className={`inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 ${
                          isActive
                            ? "text-caramel hover:text-cream"
                            : "text-taupe hover:text-cream"
                        }`}
                      >
                        <span>Lihat Pilihan</span>
                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                            isActive
                              ? "bg-caramel text-espresso"
                              : "bg-espresso-surface border border-[rgba(244,239,234,0.14)] text-cream"
                          }`}
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
