"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { STORY_METRICS } from "@/data/kala";
import { TopographicContourBg } from "./BrandSvg";
import { PillButton } from "./PillButton";

export function StorySection() {
  return (
    <section
      id="cerita"
      className="py-20 sm:py-28 relative border-y border-[rgba(244,239,234,0.08)] bg-espresso-deep/50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Tall Editorial Barista Pour-Over Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-xl overflow-hidden border border-[rgba(244,239,234,0.10)] shadow-editorial bg-espresso-surface">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <Image
                  src="/images/barista-pourover.webp"
                  alt="Barista Kala Roastery Bandung menuangkan air panas perlahan pada seduhan manual V60"
                  width={960}
                  height={1200}
                  sizes="(max-width: 1023px) 100vw, 500px"
                  quality={80}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161210]/85 via-transparent to-transparent" />
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-4 py-3 rounded-lg bg-espresso/80 backdrop-blur-md border border-[rgba(244,239,234,0.10)]">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-caramel">
                    Slow Bar Craft
                  </p>
                  <p className="text-xs sm:text-sm text-cream mt-0.5">
                    Presisi Suhu 92°C · Ekstraksi Manual
                  </p>
                </div>
                <span className="font-serif italic text-sm text-taupe">
                  02:45
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Topographic Contour Background + Story + 3 Large Serif Metrics */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative rounded-2xl p-6 sm:p-10 lg:p-12 border border-[rgba(244,239,234,0.08)] bg-espresso-surface/40 overflow-hidden"
          >
            {/* Subtle Inline SVG Topographic Highland Contour Lines */}
            <TopographicContourBg className="absolute inset-0 w-full h-full" />

            <div className="relative z-10">
              <p className="text-xs uppercase tracking-[0.26em] text-caramel mb-4">
                Filosofi Seduh
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] text-cream leading-[1.14] font-medium">
                Dari Kebun Dataran Tinggi{" "}
                <span className="italic font-normal text-caramel">
                  Hingga Cangkir Anda
                </span>
              </h2>

              <div className="mt-6 space-y-4 text-sm sm:text-base text-taupe leading-relaxed max-w-2xl">
                <p>
                  Bagi kami di Kala Roastery, secangkir kopi adalah dialog
                  panjang antara tanah vulkanik, tangan petani, dan kesabaran
                  waktu. Kami bermitra langsung dengan prosesor kopi di Aceh
                  Gayo, Gunung Puntang, hingga Manggarai Flores untuk menjaga
                  jejak rasa asli tiap panen.
                </p>
                <p>
                  Setiap biji disangrai dalam skala mikro di ruang sangrai kami
                  setiap pekan—menghasilkan profil rasa yang bersih, manis
                  alami, dan selalu segar saat diseduh di hadapan Anda.
                </p>
              </div>

              {/* 3 Large Serif Metrics */}
              <div className="mt-10 pt-8 border-t border-[rgba(244,239,234,0.10)] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
                {STORY_METRICS.map((metric) => (
                  <div key={metric.label} className="space-y-1.5">
                    <p className="font-serif text-4xl sm:text-[2.75rem] leading-none text-cream font-medium tracking-tight">
                      {metric.value}
                    </p>
                    <p className="text-xs sm:text-sm text-taupe">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-9">
                <PillButton href="#ruang" variant="subtle" icon="right">
                  Lihat Ruang &amp; Slow Bar
                </PillButton>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
