"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  Phone,
  ShoppingBag,
} from "lucide-react";
import { KalaLogoMark } from "./BrandSvg";
import { PillButton } from "./PillButton";

interface LocationFooterProps {
  onOpenReservation: () => void;
}

interface OpenStatus {
  isOpen: boolean;
  stateLabel: string;
  detailLabel: string;
}

function computeWibStatus(): OpenStatus {
  try {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date());
    const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);

    if (hour >= 7 && hour < 22) {
      return {
        isOpen: true,
        stateLabel: "Buka Sekarang",
        detailLabel: "Hingga 22.00 WIB",
      };
    }

    if (hour < 7) {
      return {
        isOpen: false,
        stateLabel: "Tutup Sementara",
        detailLabel: "Buka hari ini pukul 07.00 WIB",
      };
    }

    return {
      isOpen: false,
      stateLabel: "Tutup Sementara",
      detailLabel: "Buka besok pukul 07.00 WIB",
    };
  } catch {
    return {
      isOpen: true,
      stateLabel: "Buka Setiap Hari",
      detailLabel: "07.00 – 22.00 WIB",
    };
  }
}

export function LocationFooter({ onOpenReservation }: LocationFooterProps) {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    setStatus(computeWibStatus());
    const timer = setInterval(() => {
      setStatus(computeWibStatus());
    }, 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer
      id="lokasi"
      className="pt-20 sm:pt-28 pb-24 border-t border-[rgba(244,239,234,0.10)] bg-espresso-deep/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* 2-Column Contact & Map Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Info, Live Open Status & Quick Order Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-caramel mb-3">
                Lokasi &amp; Jam Seduh
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-cream leading-[1.14] font-medium">
                Singgah di Ruang{" "}
                <span className="italic font-normal text-caramel">
                  Kala Roastery
                </span>
              </h2>

              {/* Live Editorial Open Status Line */}
              <div
                className={`mt-5 pl-3.5 border-l-2 ${
                  status && !status.isOpen
                    ? "border-taupe/40"
                    : "border-caramel"
                }`}
              >
                {status ? (
                  <p className="text-xs sm:text-[13px] flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                    <span
                      className={`uppercase tracking-[0.18em] font-semibold ${
                        status.isOpen ? "text-caramel" : "text-taupe"
                      }`}
                    >
                      {status.stateLabel}
                    </span>
                    <span aria-hidden="true" className="text-taupe/40">
                      /
                    </span>
                    <span className="text-cream/85">{status.detailLabel}</span>
                  </p>
                ) : (
                  <p className="text-xs sm:text-[13px] flex items-center gap-2.5">
                    <span className="uppercase tracking-[0.18em] font-semibold text-caramel">
                      Jam Seduh
                    </span>
                    <span aria-hidden="true" className="text-taupe/40">
                      /
                    </span>
                    <span className="text-cream/85">07.00 – 22.00 WIB</span>
                  </p>
                )}
              </div>

              {/* Details */}
              <address className="mt-7 space-y-4 text-sm not-italic">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-caramel shrink-0 mt-1" />
                  <div>
                    <p className="text-cream font-medium">
                      Flagship Bandung &amp; Roastery
                    </p>
                    <p className="text-taupe mt-0.5 leading-relaxed">
                      Jl. Progo No. 28, Citarum, Kec. Bandung Wetan,
                      <br />
                      Kota Bandung, Jawa Barat 40115
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-caramel shrink-0 mt-1" />
                  <div>
                    <p className="text-cream font-medium">Jam Operasional</p>
                    <p className="text-taupe mt-0.5">
                      Setiap Hari · 07.00 – 22.00 WIB
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-caramel shrink-0 mt-1" />
                  <div>
                    <p className="text-cream font-medium">
                      WhatsApp &amp; Reservasi
                    </p>
                    <a
                      href="tel:+6281234567890"
                      className="text-taupe hover:text-caramel transition-colors mt-0.5 inline-block"
                    >
                      +62 812-3456-7890
                    </a>
                  </div>
                </div>
              </address>
            </div>

            {/* Quick Order & Reservation CTAs */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://gofood.co.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-espresso-surface border border-[rgba(244,239,234,0.12)] text-xs font-medium text-cream hover:border-caramel/60 hover:text-caramel transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-caramel" />
                  <span>GoFood</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>

                <a
                  href="https://food.grab.com/id/id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-espresso-surface border border-[rgba(244,239,234,0.12)] text-xs font-medium text-cream hover:border-caramel/60 hover:text-caramel transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-caramel" />
                  <span>GrabFood</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-espresso-surface border border-[rgba(244,239,234,0.12)] text-xs font-medium text-cream hover:border-caramel/60 hover:text-caramel transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-caramel" />
                  <span>@kalaroastery.id</span>
                </a>
              </div>

              <div>
                <PillButton
                  onClick={onOpenReservation}
                  variant="primary"
                  icon="up-right"
                >
                  Reservasi Meja Sekarang
                </PillButton>
              </div>
            </div>
          </motion.div>

          {/* Right: Dark-Themed Embedded Google Maps Iframe */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="relative h-full min-h-[340px] sm:min-h-[420px] rounded-xl overflow-hidden border border-[rgba(244,239,234,0.12)] bg-espresso-surface shadow-editorial">
              <iframe
                title="Peta Lokasi Kala Roastery Jl. Progo Bandung"
                src="https://www.google.com/maps?q=Jalan+Progo,+Citarum,+Bandung+Wetan,+Bandung&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0 kala-map-filter"
              />

              {/* Floating Address Card */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs p-3.5 rounded-xl bg-espresso/90 backdrop-blur-md border border-[rgba(244,239,234,0.14)] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-cream truncate">
                    KALA ROASTERY · Jl. Progo
                  </p>
                  <p className="text-[11px] text-taupe truncate">
                    Bandung Wetan, Jawa Barat
                  </p>
                </div>
                <a
                  href="https://maps.google.com/?q=Jalan+Progo,+Bandung"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-caramel/15 border border-caramel/40 text-[11px] font-medium text-caramel hover:bg-caramel hover:text-espresso transition-colors"
                >
                  <span>Rute</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-16 pt-8 border-t border-[rgba(244,239,234,0.08)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <KalaLogoMark className="w-7 h-7" />
            <span className="font-serif text-sm tracking-[0.22em] text-cream">
              KALA ROASTERY
            </span>
          </div>

          <p className="text-xs text-taupe text-center sm:text-right">
            © {new Date().getFullYear()} Kala Roastery Nusantara. Disangrai
            dengan penuh ketelitian di Bandung.
          </p>
        </div>
      </div>
    </footer>
  );
}
