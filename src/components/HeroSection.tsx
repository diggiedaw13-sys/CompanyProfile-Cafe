"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronsDown, Star } from "lucide-react";
import { PillButton } from "./PillButton";

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-x-clip"
    >
      {/* Subtle warm radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-caramel/[0.06] blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
        {/* Top Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <motion.div
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 relative z-20"
          >
            <div className="flex items-center gap-3.5 mb-6">
              <span
                aria-hidden="true"
                className="w-8 h-px bg-caramel/75 shrink-0"
              />
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.24em] text-caramel/90 font-medium">
                Bandung · Micro-Roastery &amp; Slow Bar
              </span>
            </div>

            <h1 className="font-serif text-[2.6rem] sm:text-6xl lg:text-[4.35rem] leading-[1.06] tracking-[-0.015em] text-cream font-medium">
              Seduhan Lambat,{" "}
              <span className="italic font-normal text-caramel">
                Biji Pilihan
              </span>{" "}
              Nusantara.
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-taupe font-light">
              Disangrai dalam batch kecil dari panen terbaik Gayo hingga
              Puntang, disajikan di ruang kerja dan slow bar yang tenang untuk
              menemani ritme harian Anda.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PillButton href="#menu" variant="primary" icon="right">
                Jelajahi Menu
              </PillButton>
              <a
                href="#cerita"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm text-taupe hover:text-cream transition-colors"
              >
                <span>Kenali Filosofi Kami</span>
              </a>
            </div>
          </motion.div>

          {/* Mobile / Tablet Scroll Cue (Desktop version sits beside the pop-out coffee glass below) */}
          <div className="flex lg:hidden items-center justify-between gap-4 pt-2">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-caramel/90">
                Specialty Coffee &amp; Micro-Roastery
              </p>
              <p className="text-xs text-taupe/80 mt-0.5 font-mono">
                06°54&apos;S · 107°37&apos;E — Bandung
              </p>
            </div>
            <a
              href="#kategori"
              aria-label="Gulir ke bagian sajian kami"
              className="w-10 h-10 rounded-full border border-[rgba(244,239,234,0.14)] bg-espresso-surface/60 flex items-center justify-center shrink-0"
            >
              <ChevronsDown className="w-4 h-4 text-caramel animate-bounce" />
            </a>
          </div>
        </div>

        {/* Bottom Cinematic Breakout Band — Iced Coffee Glass Rising Out of the Card */}
        <motion.div
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 sm:mt-10 lg:-mt-8 relative"
        >
          {/* Headroom wrapper reserves vertical space for the protruding top of the glass */}
          <div className="relative pt-[25%] sm:pt-[18%]">
            {/* Warm subtle studio glow behind the popping-out coffee glass */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[6%] left-[44%] w-[28%] h-[46%] rounded-full bg-caramel/[0.11] blur-[75px] z-0"
            />

            {/* Desktop Reference-Style Double-Chevron + Studio Label Beside the Protruding Glass */}
            <a
              href="#kategori"
              aria-label="Gulir ke bagian sajian kami"
              className="hidden lg:flex items-start gap-3.5 absolute top-[20%] right-2 xl:right-6 z-30 group"
            >
              <span className="mt-0.5 text-caramel transition-transform duration-300 group-hover:translate-y-1">
                <ChevronsDown className="w-6 h-6 stroke-[2.2]" />
              </span>
              <div className="text-left leading-snug">
                <p className="text-sm xl:text-[15px] font-medium text-cream group-hover:text-caramel transition-colors">
                  Specialty Coffee &amp;
                  <br />
                  Micro-Roastery
                </p>
                <p className="text-[11px] text-taupe/80 mt-1 font-mono">
                  06°54&apos;S · 107°37&apos;E — Bandung
                </p>
              </div>
            </a>

            {/* Responsive framing: slightly zoomed & edge-to-edge on mobile, crisp card on sm+ */}
            <div className="-mx-5 sm:mx-0 overflow-x-clip sm:overflow-visible">
              <div className="w-[142%] -ml-[26%] sm:w-full sm:ml-0">
                {/* Pixel-locked Stage: height equals exact card height so pop-out stays 100% aligned */}
                <div className="relative w-full">
                  {/* Horizontal Card / Band (1440 x 470) */}
                  <div className="relative w-full aspect-[1440/470] rounded-none sm:rounded-2xl overflow-hidden shadow-editorial bg-espresso-surface sm:ring-1 sm:ring-inset sm:ring-[rgba(244,239,234,0.14)] z-10">
                    <img
                      src="/images/hero-coffee-band.webp"
                      alt="Racikan es kopi susu signature khas Kala Roastery Bandung di atas meja kayu hangat"
                      width={2880}
                      height={940}
                      fetchPriority="high"
                      decoding="sync"
                      className="w-full h-full object-cover block"
                    />

                    {/* Left-only editorial gradient for crisp metric legibility (stops before glass at 44%) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-[44%] bg-gradient-to-r from-[#161210]/85 via-[#161210]/45 to-transparent"
                    />

                    {/* Subtle bottom vignette */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#161210]/65 to-transparent"
                    />

                    {/* Left Editorial Metrics Inside the Band (Desktop / Tablet, mirrors reference left stat) */}
                    <div className="hidden sm:flex flex-col justify-center absolute inset-y-0 left-0 z-20 pl-7 md:pl-10 lg:pl-12 max-w-[43%]">
                      <div className="flex items-end gap-6 lg:gap-9">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] leading-none text-caramel font-medium tracking-tight">
                              4.9
                            </span>
                            <Star className="w-5 h-5 md:w-6 md:h-6 text-caramel fill-caramel mb-1" />
                          </div>
                          <p className="text-xs md:text-sm text-cream/90 mt-2 font-medium tracking-wide">
                            1.200+ Ulasan Pelanggan
                          </p>
                        </div>

                        <div className="h-12 w-px bg-[rgba(244,239,234,0.18)] hidden md:block" />

                        <div className="hidden md:block">
                          <div className="font-serif text-3xl lg:text-[2.6rem] leading-none text-cream font-medium tracking-tight">
                            100%
                          </div>
                          <p className="text-xs md:text-sm text-cream/80 mt-2 tracking-wide">
                            Single Origin Lokal
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pop-Out Upper Coffee Glass — Breaks Seamlessly Above the Top Border of the Card */}
                  {/* Band height = 940px (2x Retina), overlap = 28px -> bottom offset = (1 - 28/940)*100% = 97.0213% */}
                  <img
                    src="/images/hero-coffee-popout.webp"
                    alt=""
                    aria-hidden="true"
                    width={2880}
                    height={548}
                    fetchPriority="high"
                    decoding="sync"
                    className="pointer-events-none select-none absolute left-0 w-full h-auto z-20"
                    style={{ bottom: "97.0213%" }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Highlight Metrics Strip Below the Breakout Band */}
          <div className="sm:hidden mt-4 p-4 rounded-xl bg-espresso-surface/90 border border-[rgba(244,239,234,0.10)]">
            <div className="grid grid-cols-2 divide-x divide-[rgba(244,239,234,0.12)] gap-4">
              <div className="pr-2">
                <div className="flex items-center gap-1.5">
                  <span className="font-serif text-2xl text-caramel font-medium">
                    4.9
                  </span>
                  <Star className="w-4 h-4 text-caramel fill-caramel -mt-0.5" />
                </div>
                <p className="text-xs text-taupe mt-1">
                  1.200+ Ulasan Pelanggan
                </p>
              </div>
              <div className="pl-4">
                <div className="font-serif text-2xl text-cream font-medium">
                  100%
                </div>
                <p className="text-xs text-taupe mt-1">Single Origin Lokal</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
