"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Car, MoonStar, PlugZap, Wifi } from "lucide-react";
import { SPACES } from "@/data/kala";

const FACILITIES = [
  { icon: Wifi, label: "Wi-Fi 150 Mbps", sub: "Stabil untuk meeting" },
  { icon: PlugZap, label: "Stopkontak Tiap Meja", sub: "Akses daya di tiap sudut" },
  { icon: Car, label: "Area Parkir Luas", sub: "Mobil & motor aman" },
  { icon: MoonStar, label: "Musala Nyaman", sub: "Bersih & ber-AC" },
];

export function SpacesSection() {
  return (
    <section id="ruang" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14"
        >
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.26em] text-caramel mb-3">
              Ruang &amp; Suasana
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-cream leading-[1.12] font-medium">
              Tiga Sudut Nyaman Untuk{" "}
              <span className="italic font-normal text-cream/90">
                Fokus &amp; Bercerita
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-taupe leading-relaxed">
              Pencahayaan hangat, akustik yang tenang, dan tata ruang lapang
              yang mendukung produktivitas kerja maupun jeda sore Anda.
            </p>
          </div>
        </motion.div>

        {/* 3-Column Gallery Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SPACES.map((space, idx) => (
            <motion.article
              key={space.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group rounded-xl overflow-hidden bg-espresso-surface border border-[rgba(244,239,234,0.10)] hover:border-caramel/40 transition-colors duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-espresso">
                <Image
                  src={space.image}
                  alt={`${space.title} Kala Roastery Bandung — ${space.description}`}
                  width={1200}
                  height={900}
                  sizes="(max-width: 767px) 100vw, 390px"
                  quality={80}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#211B18] via-transparent to-[#161210]/30" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-espresso/80 backdrop-blur-md border border-[rgba(244,239,234,0.14)] font-serif text-xs text-caramel">
                    {space.number}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-espresso/70 backdrop-blur-md text-[11px] text-cream/85">
                    {space.capacity}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl text-cream font-medium group-hover:text-caramel transition-colors duration-200">
                    {space.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-taupe leading-relaxed">
                    {space.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compact Facility Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 rounded-xl bg-espresso-surface/80 border border-[rgba(244,239,234,0.10)] p-5 sm:p-6"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {FACILITIES.map((fac) => {
              const Icon = fac.icon;
              return (
                <div key={fac.label} className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-espresso border border-[rgba(244,239,234,0.10)] flex items-center justify-center text-caramel shrink-0">
                    <Icon className="w-[18px] h-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-cream truncate">
                      {fac.label}
                    </p>
                    <p className="text-[11px] text-taupe truncate">
                      {fac.sub}
                    </p>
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
